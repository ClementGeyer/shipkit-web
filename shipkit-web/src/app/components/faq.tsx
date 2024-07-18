export default function FAQ() {
    return(
        <div className="bg-lightgrey px-72 py-20">
                <div className="collapse collapse-plus bg-base-200">
                    <input type="radio" name="my-accordion-3" defaultChecked />
                    <div className="collapse-title text-xl font-medium text-white">Click to open this one and close others</div>
                    <div className="collapse-content">
                        <p className="text-white">hello</p>
                    </div>
                </div>
                <div className="collapse collapse-plus bg-base-200">
                    <input type="radio" name="my-accordion-3" />
                    <div className="collapse-title text-xl font-medium text-white">Click to open this one and close others</div>
                    <div className="collapse-content">
                        <p className="text-white">hello</p>
                    </div>
                </div>
                <div className="collapse collapse-plus bg-base-200">
                    <input type="radio" name="my-accordion-3" />
                    <div className="collapse-title text-xl font-medium text-white">Click to open this one and close others</div>
                    <div className="collapse-content">
                        <p className="text-white">hello</p>
                </div>
            </div>
        </div>
    );
}