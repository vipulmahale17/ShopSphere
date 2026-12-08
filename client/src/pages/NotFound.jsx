import { Link } from "react-router-dom";

function NotFound(){
    return(
        <section className="text-center">
            <h1 className="text-5xl font-bold text-gray-800">404</h1>
            <p className="mt-4 text-gray-600">Sorry, this page does not exist.</p>
            <Link to="/" className="mt-6 inline-block rounded bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700">Back to Home</Link>
        </section>
    )
}

export default NotFound