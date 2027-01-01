
function PersonalInfo() {
  const profile = {
    name: 'Amit Kumar Mahapatra',
    title: 'WordPress | UI Developer | React.js',
    email: 'amitkumarmahapatra1410@gmail.com'
  };

  return (
    <main className="personal-info">
        <section>
            <h2 className="name">{profile.name}</h2>
            <p className="title">{profile.title}</p>
            <p className="email">{profile.email}</p>
        </section>
    </main>
  );
}

export default PersonalInfo;
