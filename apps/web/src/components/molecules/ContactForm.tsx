const fieldWrapperClassName = "relative mb-6";

const inputClassName =
    "peer block min-h-[auto] w-full rounded-sm border-0 border-b border-border bg-transparent py-[0.32rem] px-3 leading-[1.6] text-foreground outline-hidden transition-all duration-200 ease-linear placeholder:text-muted placeholder:opacity-0 focus:border-primary focus:placeholder:opacity-100 motion-reduce:transition-none";

const labelClassName =
    "pointer-events-none absolute top-0 left-3 mb-0 max-w-[90%] origin-[0_0] truncate pt-[0.37rem] leading-[1.6] text-muted transition-all duration-200 ease-out peer-focus:-translate-y-[0.9rem] peer-focus:scale-[0.8] peer-focus:text-primary motion-reduce:transition-none";

export default function ContactForm() {
    return (
        <>
            <form>
                <div className={fieldWrapperClassName}>
                    <input type="text"
                        className={inputClassName}
                        id="exampleInput90" placeholder="Name" />
                    <label
                        className={labelClassName}
                        htmlFor="exampleInput90">Name
                    </label>
                </div>
                <div className={fieldWrapperClassName}>
                    <input type="email"
                        className={inputClassName}
                        id="exampleInput91" placeholder="Email address" />
                    <label
                        className={labelClassName}
                        htmlFor="exampleInput91">Email address
                    </label>
                </div>
                <div className={fieldWrapperClassName}>
                    <textarea
                        className={inputClassName}
                        id="exampleFormControlTextarea1" rows={3} placeholder="Your message"></textarea>
                    <label htmlFor="exampleFormControlTextarea1"
                        className={labelClassName}>Message</label>
                </div>

                <button type="button"
                    className="inline-block w-full rounded-sm bg-primary px-6 pt-2.5 pb-2 text-xs font-medium uppercase leading-normal text-primary-foreground shadow-md transition duration-150 ease-in-out hover:bg-primary-hover hover:shadow-lg focus:bg-primary-hover focus:outline-hidden focus:ring-4 focus:ring-primary/40 active:bg-primary-hover lg:mb-0">
                    Send
                </button>
            </form>
        </>
    )
}
