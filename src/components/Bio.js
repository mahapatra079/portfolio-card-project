
function Bio() {

    const bioInfo = 'Professional with 6.2 years of overall IT experience, including 4.9 years of hands-on experience in frontend development. Skilled in React.js, Next.js, JavaScript, TypeScript, HTML5, CSS3, and Tailwind CSS. Experienced in building responsive and scalable web applications using reusable UI components, state management, REST API integration, web accessibility, and performance optimization.'
    const skills = ["React", "JS", "HTML", "CSS", "Responsive UI"]
        
  return (
    <div className="bio-section">
        <h3>About me</h3>
        <p className="bio-info">{bioInfo}</p>
        <h3 className="skills">Skills</h3>
          <div className="skills-container">
              {skills.map((skill,index) => (
                  <span className="skill-tag" key={index}>{skill}</span>
              ))}
          </div>
    </div>
  )
}

export default Bio;
