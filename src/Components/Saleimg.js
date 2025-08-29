import saleimg from "../assets/Images/sale-img.jpg"
function Saleimg(){
  return(
    <div className="sale-img__banner">
        <div className="sale__img">
            <img src={saleimg} alt="sale-img"/>
        </div>
        <div className="banner">
            <h1>Skills that start careers</h1>
            <p>Introducing Career Accelerators - focus on the skills and real-world experience that'll get you noticed.
            </p>
            <button>Explore All Career Accelerators</button>

        </div>
    </div>
  )
}
export default Saleimg