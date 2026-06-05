 
import './App.css'
import Header from './components/layout/Header'


// images
import Ico from './assets/img/icon.png';   
function App() { 

  return (
    <div className="wrapper">
      <div className="sec-mv">
      <Header />
      <div id="first-link" className="banner-sec">
        <div className="banner-icon text-center">
          <img src={Ico} alt="Banner Icon" className="icon-img" />
        </div>
        <h1 className="banner-ttl">Party Jokes Startling But Unnecessary</h1>
        <p className="banner-des">
          So when its time to finally get your children that very first telescope, you want to make sure it’s just the
          right
          thing.
        </p>
        <div className="text-center">
          <a href="#" className="banner-btn">Button</a>
        </div>
      </div> 
      </div>
       <section id="second-link" className="second-link-sec bg-secondary">
      <div className="inner-sec  d-flowroot">
        <div className="second-lt">
          <h2 className="sec-link-ttl cmn-ttl">Second Link</h2>
          <p className="sec-link-des">First off, you will need to set a budget
            for your new<span className="design-fill-text"> for your new</span> purchase before deciding whether to shop
            for
            notebook or desktop computers. Many offices use.
          </p>
          <a href="#" className="sec-link-lk  color-orange">Learn More</a>
        </div>
        <div className="second-rt">
          <img src="img/img_seclink.jpg" className="sec-link-img" alt="Second Link" />
        </div>
      </div>
    </section>
    </div>
  )
}

export default App;
