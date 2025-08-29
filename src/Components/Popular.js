import recommend_img1 from "../assets/Images/recommend_img_1.jpeg"
import recommend_img2 from "../assets/Images/recommend_img_2.jpeg"
import recommend_img3 from "../assets/Images/recommend_img_3.jpeg"
import recommend_img4 from "../assets/Images/recommend_img_4.jpeg"
function Popular(){
  return(
    <div className="popular">
        <h1>Most Popular</h1>
        <p>Pick the best fit</p>
        <div className="popular__container">
            <div className="course__card">
                <img src={recommend_img1} alt=""/>
                <h4>Python Data Visualization Masterclass</h4>
                <p>Col steele</p>
                <p>4.8 ⭐⭐⭐⭐</p>
                <p>₹449 <del>1999</del></p>
            </div>
            <div className="course__card">
                <img src={recommend_img2} alt=""/>
                <h4>Web Development Bootcamp | Advance</h4>
                <p>Col steele</p>
                <p>4.8 ⭐⭐⭐⭐</p>
                <p>₹449 <del>1999</del></p>
            </div>
            <div className="course__card">
                <img src={recommend_img3} alt=""/>
                <h4>Master UI/UX Designing with Figma</h4>
                <p>Col steele</p>
                <p>4.8 ⭐⭐⭐⭐</p>
                <p>₹449 <del>1999</del></p>
            </div>
            <div className="course__card">
                <img src={recommend_img4} alt=""/>
                <h4>Basic to Advance Java Core Training</h4>
                <p>Col steele</p>
                <p>4.8 ⭐⭐⭐⭐</p>
                <p>₹449 <del>1999</del></p>
            </div>
            <div className="course__card">
                <img src={recommend_img2} alt=""/>
                <h4>Web Development Bootcamp | Advance</h4>
                <p>Col steele</p>
                <p>4.8 ⭐⭐⭐⭐</p>
                <p>₹449 <del>1999</del></p>
            </div>
            <div className="course__card">
                <img src={recommend_img4} alt=""/>
                <h4>Basic to Advance Java Core Training</h4>
                <p>Col steele</p>
                <p>4.8 ⭐⭐⭐⭐</p>
                <p>₹449 <del>1999</del></p>
            </div>
            <div className="course__card">
                <img src={recommend_img1} alt=""/>
                <h4>Python Data Visualization Masterclass</h4>
                <p>Col steele</p>
                <p>4.8 ⭐⭐⭐⭐</p>
                <p>₹449 <del>1999</del></p>
            </div>
            <div className="course__card">
                <img src={recommend_img3} alt=""/>
                <h4>Master UI/UX Designing with Figma</h4>
                <p>Col steele</p>
                <p>4.8 ⭐⭐⭐⭐</p>
                <p>₹449 <del>1999</del></p>
            </div>


        </div>
    </div>
  )

}
export default Popular