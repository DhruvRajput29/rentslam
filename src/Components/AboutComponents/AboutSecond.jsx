import "../../Styles/AboutComponents/AboutSecond.css"
import member1 from "../../images/AboutPage/member1.webp"
import member2 from "../../images/AboutPage/member2.webp"
import member3 from "../../images/AboutPage/member3.webp"


const Realestateagents = () => {

    const agents = [
        {
            img: member1,
            name: "Peter de Vreede",
            post: "CEO",
            introduction: "Peter studied International Management and worked at various multinationals. He has lived in many different countries for study and work. But he co-founded RentSlam based on his experience at other startups, such as JustLanded (a website that helps expats). “I saw that finding a rental property is one of the most frustrating tasks people face when moving to big cities.” So after a detour, Peter finally found his goal; “Let's make finding a house suck less.”"
        },
        {
            img: member2,
            name: "Raúl Amedey Ciria",
            post: "CTO",
            introduction: "Raúl studied computer science and has more than 15 years of experience as a software developer. As a tenant himself, he agrees, the process is very bad. In recent years he has focused on machine learning, Artificial Intelligence and natural language processing. He is obsessed with creating a positive rental property finding experience using artificial intelligence. He enjoys swimming, dancing and traveling around the world."
        },
        {
            img: member3,
            name: "Nico van Schooten",
            post: "Marketing Manager",
            introduction: "Nico is the youngest of the team. His first experience with RentSlam was as a customer. After finding his home and being impressed with the service, he decided to call RentSlam. The telephone conversation resulted in a freelance assignment. A year later he fully joined RentSlam as a marketeer and customer service representative. Nico is very social, loves good food and drinks with friends. He prefers a good conversation (with a cup of coffee) to an email!"
        },
    ]
    return (
        <>
            <section className="realestateagentssection">
                <div className="container">
                    <div className="realestateagentsmain">
                        <h1> <span> Our team</span>  is always ready to help you out</h1>
                        {

                            <div className="agents">
                                {agents.map((agent, index) => (
                                    <div className="agent-card" key={index}>
                                        <img  src={agent.img} alt={agent.name} />

                                        <div className="details">
                                            <h2>{agent.name}</h2>
                                            <span>{agent.post}</span>
                                            <p>{agent.introduction}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                        }
                    </div>
                </div>
            </section>
        </>
    );
}
export default Realestateagents