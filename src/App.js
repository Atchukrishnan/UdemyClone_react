import Navbar from "./Components/Navbar"
import Categories from "./Components/Categories"
import Saleimg from "./Components/Saleimg"
import Recommended from "./Components/Recommended"
import Topics from "./Components/Topics"
import Popular from "./Components/Popular"
import Footer from "./Components/Footer"

function App() {
    return (
        <div>
            <Navbar></Navbar>
            <Categories></Categories>
            <Saleimg></Saleimg>
            <Recommended></Recommended>
            <Topics></Topics>
            <Popular></Popular>
            <Footer></Footer>

        </div>
    )
}
export default App