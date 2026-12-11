
import "../../Styles/ContactComponents/ContactSecond.css";

import icon1 from "../../svgs/ContactComponents/email.svg";
import icon2 from "../../svgs/ContactComponents/phone.svg";
import icon3 from "../../svgs/ContactComponents/building.svg";

const ContactSecond = () => {

    // CONTACT DETAILS
    const details = [
        {
            id: 1,
            icon: icon1,
            title: "Email",
            description:
                "You can contact us for questions by email at support@rentslam.com"
        },
        {
            id: 2,
            icon: icon2,
            title: "Phone",
            description:
                "We are available by phone on weekdays from 09:00 to 12:00 at 020-2394992"
        },
        {
            id: 3,
            icon: icon3,
            title: "Office",
            description:
                "Our office address is Paulus Potterstraat 32 in Amsterdam. By appointment only."
        }
    ];

    return (
        <section className="ContactSecond">
            <div className="container">
                <div className="Contactsecondmain">

                    {details.map((item) => (
                        <div
                            className="Contactsecondmaindata"
                            key={item.id}
                        >
                            <img alt="" src={item.icon}  />
                            <div>

                            <h3>{item.title}</h3>

                            <p>{item.description}</p>
                            </div>
                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
};

export default ContactSecond;
