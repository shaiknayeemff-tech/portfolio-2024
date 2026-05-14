import './home.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

const Home = () => {

  return (
    <div className="A1" id="A1">
      <div className="p1"></div>

      <div className="e1">
        <h1>
          Hi, I'm Nayeem!
          <i className="fa-solid fa-hand fa-shake" style={{ color: '#FFD43B', marginLeft: '15px' }}></i>
        </h1>
        <p>
          <b>I wear many hats:</b> As a <b>tech enthusiast, quick learner, </b>and <b>problem-solver.</b> 
          Innovator in code, always adapting and refining. Sometimes introverted, but always determined to get things done. 
          And yes, always focused on the bigger picture, pushing boundaries with every line of code I write.
        </p>
        <p>
          Recent Graduate @ <a href="https://www.vvitguntur.com/" className="kover-link">Vasireddy Venkatadri Institute of Technology</a>
        </p>
        <div className="social-icons">
          <a href="mailto:shaikabdul3133@gmail.com"><i className="fa-solid fa-envelope fa-beat" style={{ margin: '10px' }}></i></a>
          <a href="https://www.linkedin.com/in/nayeem1403/"><i className="fa-brands fa-linkedin fa-beat" style={{  margin: '10px' }}></i></a>
          <a href="https://github.com/Nayeem-stud"><i className="fa-brands fa-github fa-beat" style={{  margin: '10px' }}></i></a>
        </div>
      </div>

      <div className="w1">Abdul Nayeem Shaik © 2024 | Made with ❤️ (love) and 💻 (code)</div>
    </div>
  );
}

export default Home;
