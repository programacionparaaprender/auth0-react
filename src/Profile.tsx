import { useAuth0 } from '@auth0/auth0-react';


const Profile = () => {
  const { user, isLoading, error } = useAuth0();

  if (isLoading) {
    return <div>Cargando perfil...</div>;
  }

  if (error) {
    return <div>Error al cargar el perfil: {error.message}</div>;
  }

  if (!user) {
    return <div>Por favor, inicia sesión para ver tu perfil.</div>;
  }

  return (
    <div>
      <h1>Perfil del Usuario</h1>
      
      {/* Mostrar información básica del usuario */}
      <div>
        <img 
          src={user.picture} 
          alt={user.name} 
          style={{ width: 100, borderRadius: '50%' }}
        />
        <h2>{user.name}</h2>
        <p>{user.email}</p>
      </div>

      {/* Mostrar el objeto completo del perfil en formato JSON */}
      <h3>Datos completos del perfil:</h3>
      <pre style={{
        backgroundColor: '#f4f4f4',
        padding: '15px',
        borderRadius: '5px',
        overflow: 'auto',
        fontSize: '14px'
      }}>
        {JSON.stringify(user, null, 2)}
      </pre>
    </div>
  );
};

export default Profile;