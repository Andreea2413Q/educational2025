const UserNotification = ({ currentUser }) => {
  if (currentUser) return null;

  return (
    <div className="mx-auto mt-4  border-yellow-400 border backdrop-blur-lg p-4 shadow-lg">
      <p className="text-auriu text-center text-sm sm:text-base">
        Conectează-te pentru a-ți sincroniza progresul pe toate dispozitivele
      </p>
    </div>
  );
};

export default UserNotification;