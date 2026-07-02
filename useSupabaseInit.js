import { useEffect } from 'react';

function useSupabaseInit(onUserLoaded) {
  useEffect(() => {
    let unsubscribe = null;

    // Initialize Supabase connection
    const initSupabase = async () => {
      try {
        // Check if Supabase client is available
        const supabase = await import('./supabase').then(m => m.supabaseClient);
        
        if (supabase) {
          // Get current session
          try {
            const { data: { session } } = await supabase.auth.getSession();
            if (session?.user) {
              onUserLoaded(session.user);
            }
          } catch {
            // Session check failed, continue
          }

          // Listen for auth changes
          try {
            const { data: { subscription } } = supabase.auth.onAuthStateChange(
              (event, session) => {
                if (session?.user) {
                  onUserLoaded(session.user);
                } else {
                  onUserLoaded(null);
                }
              }
            );
            unsubscribe = () => subscription?.unsubscribe();
          } catch {
            // Auth subscription failed, continue
          }
        }
      } catch (error) {
        console.error('Supabase initialization error:', error);
        // App works without Supabase (offline mode)
      }
    };

    initSupabase();

    // Return cleanup function
    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, [onUserLoaded]);
}

export default useSupabaseInit;
