const features = [
    {
        title: "NextJS Boilerplate",
        desc: "boilerplate",
    },
    {
        title: "NextJS Boilerplate",
        desc: "boilerplate",
    },
    {
        title: "NextJS Boilerplate",
        desc: "boilerplate",
    },
    {
        title: "NextJS Boilerplate",
        desc: "boilerplate",
    },
    {
        title: "NextJS Boilerplate",
        desc: "boilerplate",
    },
    {
        title: "NextJS Boilerplate",
        desc: "boilerplate",
    },
]

export default function Features() {
    return(
        <div className="grid gap-1 mx-36 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {features.map((feature, key) => {
                return(
                    <div className="card bg-neutral text-neutral-content m-auto my-2" key={key}>
                        <div className="card-body items-center text-center">
                            <h2>{feature.title}</h2>
                            <p>{feature.desc}</p>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}