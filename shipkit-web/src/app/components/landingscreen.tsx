export default function LandingScreen() {
    return(
        <div className="hero pt-40">
            <div className="hero-content text-center">
                <div className="max-w-md">
                    <h1 className="text-5xl font-bold text-white">ShipKit</h1>
                    <p className="py-6 text-white opacity-70">
                        Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
                        quasi. In deleniti eaque aut repudiandae et a id nisi.
                    </p>
                    <div className="flex justify-around">
                        <button className="btn bg-blue btn-md text-white hover:opacity-50">Purchase</button>
                        <button className="btn bg-grey btn-md btn-outline">Try demo</button>
                    </div>
                    <div className="aspect-video mt-4">
                        <iframe 
                            src="https://www.youtube.com/watch?v=H58vbez_m4" 
                            width="300" 
                            height="200" 
                            frameBorder="0" 
                            allowFullScreen>
                        </iframe>
                    </div>
                    {/* <iframe src="https://www.youtube.com/watch?v=H58vbez_m4E" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"/> */}
                </div>
            </div>
        </div>
    );
}