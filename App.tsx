
import { useEffect } from 'react';
import { Provider } from 'react-redux';
import { onAuthStateChanged } from 'firebase/auth';

import { store } from './src/store/store';
import { auth } from './src/config/firebase';

import { setUser } from './src/store/slices/authSlice';
import { getUserAvatar } from './src/services/userService';

import RootNavigator from './src/navigation/RootNavigator';

export default function App() {
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          // Recuperamos la foto desde Firestore
          const avatar = await getUserAvatar(user.uid);

          // Actualizamos Redux con todos los datos del perfil
          store.dispatch(
            setUser({
              uid: user.uid,
              email: user.email,
              avatarBase64: avatar,
            })
          );
        } catch (error) {
          console.error('Error recuperando el perfil:', error);

          // Si falla Firestore, permitimos igualmente entrar
          store.dispatch(
            setUser({
              uid: user.uid,
              email: user.email,
              avatarBase64: null,
            })
          );
        }
      } else {
        store.dispatch(setUser(null));
      }
    });

    return unsubscribe;
  }, []);

  return (
    <Provider store={store}>
      <RootNavigator />
    </Provider>
  );
}
