import "./Projects.css";

import project1 from "../assets/project1.jpeg";
import project2 from "../assets/project2.jpeg";
import project3 from "../assets/project3.jpeg";
import project4 from "../assets/project4.jpeg";
import project5 from "../assets/project6.jpeg";
import project6 from "../assets/project7.jpeg";
import project7 from "../assets/project8.jpeg";
import project8 from "../assets/project9.jpeg";
import project9 from "../assets/project10.jpeg";

const Projects = () => {
  return (
    <section className="projects">
      <div className="projects-container">

        {/* Section Heading */}
        <div className="projects-header">
          <h2>Signature Projects</h2>
          <p>Projects that reflect our commitment to quality</p>
        </div>

        {/* Project Cards */}
        <div className="projects-grid">

          <div className="project-card">
            <img src={project1} alt="Vrindavan Yojna - Home" />
            <div className="project-info">
              <h3>Sector G, LDA Colony, Lucknow</h3>
              
            </div>
          </div>

          <div className="project-card">
            <img src={project2} alt="Alambagh Office" />
            <div className="project-info">
              <h3>Forest Colony, Gomti Nagar, Lucknow</h3>
            </div>
          </div>

          <div className="project-card">
            <img src={project3} alt="Gomti Nagar" />
            <div className="project-info">
              <h3>Moti Jheel Colony, Aishbagh, Lucknow</h3>
            </div>
          </div>

           <div className="project-card">
            <img src={project4} alt="Gomti Nagar" />
            <div className="project-info">
             <h3>675 Eldeco Udyaan Sector II, Lucknow</h3>
            </div>
          </div>

           <div className="project-card">
            <img src={project5} alt="Gomti Nagar" />
            <div className="project-info">
             <h3>Udyaan Complex, Ashok Nagar Society, Lucknow</h3>
            </div>
          </div>

           <div className="project-card">
            <img src={project6} alt="Gomti Nagar" />
            <div className="project-info">
             <h3>12A/363 Vrindavan Yojna R.B Road Lucknow</h3>
            </div>
          </div>

           <div className="project-card">
            <img src={project7} alt="Gomti Nagar" />
            <div className="project-info">
             <h3>Ansh state, Omaxe City, Lucknow</h3>
            </div>
          </div>


           <div className="project-card">
            <img src={project8} alt="Gomti Nagar" />
            <div className="project-info">
            <h3>Near K mart Major Pushpendra Nagar colony, Saheed Nagar, Lucknow</h3>
            </div>
          </div>


           <div className="project-card">
            <img src={project9} alt="Gomti Nagar" />
            <div className="project-info">
             <h3>Sector 19, Indira Nagar, Lucknow</h3>
            </div>
          </div>


      

        </div>

      </div>
    </section>
  );
};

export default Projects;
