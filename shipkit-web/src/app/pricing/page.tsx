import NavBar from "../components/navbar"

export default function Pricing() {
  return (
    <main className="bg-grey">
        <NavBar />
        <div className="flex justify-around py-40 mx-36 h-screen">
            <div className="card bg-lightgrey w-96 shadow-xl">
                <div className="card-body">
                    <h2 className="card-title text-white text-center w-100">Starter</h2>
                    <p className="text-white text-center">If a dog chews shoes whose shoes does he choose?</p>
                    <div className="card-actions justify-center">
                        <button className="btn bg-grey">Buy Now</button>
                    </div>
                </div>
            </div>

            <div className="card bg-lightgrey w-96 shadow-xl">
                <div className="card-body">
                    <h2 className="card-title text-white text-center w-100">Pro</h2>
                    <p className="text-white text-center">If a dog chews shoes whose shoes does he choose?</p>
                    <div className="card-actions justify-center">
                        <button className="btn bg-grey">Buy Now</button>
                    </div>
                </div>
            </div>
        </div>
    </main>
  );
}
