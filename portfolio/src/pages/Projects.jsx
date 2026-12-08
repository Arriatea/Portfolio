import hidroguardImg from "../assets/imgs/projeto-hidroguard.png";
import passaBolaImg from "../assets/imgs/projeto-passabola.png";
import adaptaiImg from "../assets/imgs/projeto-adaptai.png";
import coffeConnectImg from "../assets/imgs/projeto-coffeeconnect.png";
import nasaLogoImg from "../assets/imgs/logo_nasa.png";
import dataImg from "../assets/imgs/dados_imagem.png";
import syndCoverImg from "../assets/imgs/synd-cover.webp";
import gotaAGotaCoverImg from "../assets/imgs/gota-a-gota-cover.webp";

export const Projects = () => {
  const projects = [
    {
      title: "SYND — Desafio Next (1st place)",
      desc: "Conversational intelligence platform that turns sales meetings into structured, actionable data for salespeople and managers. Built by our group, SYND, for the Desafio Next (FIAP × TOTVS), a 9-month challenge based on a real problem proposed by TOTVS, where we won 1st place in October 2026.",
      tech: [
        "Python",
        "Google ADK",
        "Gemini",
        "Google Cloud Run",
        "Java",
        "React",
      ],
      img: syndCoverImg,
      link: "https://www.linkedin.com/feed/update/urn:li:activity:7520158764704960512/",
      linkLabel: "View LinkedIn post",
      details: [
        "Selected among the top 20 groups, then among the 6 groups taken to the Next fair, where the project was evaluated by professors, evaluators and people from the partner company.",
        "Multi-agent architecture with Google ADK and Gemini, deployed on Google Cloud Run: a pipeline of agents for transcription, insight extraction, customer engagement analysis and salesperson performance evaluation.",
        "Every insight gets a confidence score from 0 to 100; below 70, it only counts after the salesperson validates it.",
        "Lya, a conversational assistant, answers questions about clients and meetings, and a negotiation simulation lets salespeople practice with an AI-played client.",
        "Java/Spring backend with Firestore and a React frontend.",
        "Private repository, available on request.",
      ],
    },
    {
      title: "Gota a Gota — Global Solution",
      desc: "FIAP Global Solution (CitizenTech) project for rural communities in the semi-arid region of Rio Grande do Norte, Brazil, that received a well. It takes care of what comes after the well, so water turns into food and income: the app shows whether the water is safe and how long it will last, guides the vegetable garden, teaches how to plant and sell, calculates a minimum selling price and connects families to buyers.",
      tech: [
        "React",
        "FastAPI",
        "Python",
        "Google ADK",
        "Gemini",
        "ESP32",
        "Wokwi",
      ],
      img: gotaAGotaCoverImg,
      link: "https://github.com/Arriatea/GS-CitzenTech",
      details: [
        "ESP32 simulated on Wokwi measures the water tank level, sunlight and soil moisture, controls the solar pump and sends readings to the API over Wi-Fi.",
        "FastAPI backend calculates the water status, including days of drinking water left, and the minimum selling price from production cost, local merchants' prices and Ceasa/RN wholesale prices.",
        "Gotinha, a voice assistant built with Google ADK and Gemini, answers questions about water, the garden, prices and buyers, using the API as its tools.",
        "Mobile-first React app designed for people with low literacy: audio description on every screen, voice interaction and offline support.",
        "NGO dashboard to monitor each community's water tank, solar pump, water quality and garden cameras.",
        "Front end deployed on Vercel and API on Render; except for the Ceasa/RN prices, the data is simulated.",
      ],
    },
    {
      title: "Global Solution — Data Science",
      desc: "Data Science project developed at FIAP using NASA FIRMS/VIIRS fire hotspot data from Brazil in 2024. The project explores temporal patterns, performs data preprocessing, outlier analysis, feature engineering and Machine Learning modeling to generate insights from environmental satellite data.",
      tech: [
        "Python",
        "Pandas",
        "Scikit-learn",
        "Streamlit",
        "Matplotlib",
        "NASA FIRMS",
        "Machine Learning",
        "EDA",
      ],
      img: nasaLogoImg,
      link: "https://github.com/Arriatea/Sprint-Data_Science",
      details: [
        "Analyzed over 1.9 million fire hotspot records from NASA FIRMS/VIIRS.",
        "Performed exploratory data analysis, temporal analysis and outlier detection.",
        "Built Machine Learning experiments using Python, Pandas and Scikit-learn.",
        "Developed visual insights focused on environmental monitoring and data-driven decision making.",
      ],
    },
    {
      title: "Business Opening Forecast",
      desc: "Machine Learning and analytics project based on a real technical case, adapted into an anonymized portfolio project. The solution forecasts business openings by city, segment and time period, combining exploratory analysis, feature engineering and predictive modeling.",
      tech: [
        "Python",
        "Pandas",
        "Scikit-learn",
        "Streamlit",
        "Random Forest",
        "Machine Learning",
        "Forecasting",
        "EDA",
      ],
      img: dataImg,
      link: "https://github.com/Arriatea/previsao-abertura-empresas",
      details: [
        "Built a forecasting pipeline using temporal features, lag variables and moving averages.",
        "Trained and evaluated a Random Forest model for business opening prediction.",
        "Used MAE and WMAPE to evaluate model performance.",
        "Adapted the original case into a public portfolio project while preserving confidentiality.",
      ],
    },
    {
      title: "Flood Monitoring System",
      desc: "Developed by HidroGuard as a FIAP project, this system monitors flood levels in real time and alerts users to risk situations, detecting people in flooded areas to enable quick rescue actions.",
      tech: ["Arduino", "Sensors", "LCD 16x2", "Wokwi"],
      img: hidroguardImg,
      link: "https://github.com/Arriatea/GsEdge_Computing",
      details: [
        "Uses ultrasonic and presence sensors for dual-layer flood detection.",
        "Built with Arduino UNO and visual indicators for risk levels.",
        "Simulated and validated through Wokwi for real-time accuracy.",
        "Designed to assist emergency teams with early flood warnings.",
      ],
    },
    {
      title: "IoT Goal Monitoring System",
      desc: "Created by Nova Tech Global for FIAP, this system tracks goals and kick speed using IoT sensors and real-time dashboards for validation and playback.",
      tech: ["Node-RED", "MQTT", "IoT", "Cameras", "Sensors"],
      img: passaBolaImg,
      link: "https://github.com/Arriatea/Sprint-3-Edge-Computing",
      details: [
        "Employs infrared and motion sensors for instant goal detection.",
        "Node-RED dashboard built for monitoring events in real time.",
        "MQTT protocol ensures fast and reliable device communication.",
        "Integrates replay capture and validation for match analytics.",
      ],
    },
    {
      title: "AdaptAI",
      desc: "Winner of the Google Gen Ai Hackathon 2025, AdaptAI is an intelligent accessibility platform hosted on Google Cloud. It leverages AI to adapt websites dynamically for users with different accessibility needs, promoting inclusion through real-time interface personalization.",
      tech: [
        "Google Cloud",
        "Vertex AI",
        "Firebase",
        "Firestore",
        "VertexAi",
        "DialogFlow"
      ],
      img: adaptaiImg,
      link: "https://www.linkedin.com/posts/marco-aur%C3%A9lio-souza-arriate-667a25355_1%C2%BA-lugar-no-hackathon-da-google-utilizando-activity-7386055273896906753-O9Jh?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFibT28BJCep6f6uYinHm5oAKnhdkJwh8QM",
      details: [
        "Built entirely within Google Cloud’s ecosystem for scalability.",
        "Vertex AI and TensorFlow used for model training and interface adaptation.",
        "Firestore manages real-time user data and interaction preferences.",
        "Integrates OpenAI API for natural language understanding and user feedback.",
        "Currently in pilot phase, validating the solution with educational institutions.",
      ],
    },
    {
      title: "CoffeeConnect",
      desc: "CoffeeConnect is an IoT-based system designed to monitor employee break times in real time within corporate environments. Built with ESP32, MQTT, and Node-RED, the solution tracks when users start or end a break through a physical button, visualizes the data on a live dashboard, and provides clear visual feedback using an RGB LED.",
      tech: [
       "Node-RED",
        "MQTT",
        "IoT",
        "Sensors"
      ],
      img: coffeConnectImg,
      link: "https://github.com/Arriatea/GS-2-Edge_Computing",
      details: [
        "ESP32 publishes real-time break state updates to an MQTT broker.",
        "Physical button works in toggle mode to start or end a break.",
        "RGB LED provides immediate visual feedback for active and break states.",
        "Node-RED processes MQTT messages and displays live counters and charts.",
        "Dashboard updates instantly with the number of people currently on break.",
        "System includes safeguards to prevent invalid states, such as negative counts.",
        "Entire flow was simulated and tested using Wokwi before deployment."
      ],
    },
  ];

  return (
    <section
      id="projects"
      className="min-h-screen flex flex-col justify-center items-center px-6 bg-black/95 text-white relative z-10"
    >
      <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-fuchsia-500 to-purple-400 bg-clip-text text-transparent animate-gradient">
        Projects
      </h2>

      <p className="text-gray-400 mb-12 max-w-xl text-center">
        Some of my main projects.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl">
        {projects.map((proj, i) => (
          <div
            key={i}
            className="rounded-2xl bg-white/5 border border-purple-600/30 backdrop-blur-md hover:border-purple-500 transition-all duration-300 overflow-hidden"
          >
            <img
              src={proj.img}
              className={`w-full h-48 ${
                proj.contain ? "object-contain p-6 bg-black/40" : "object-cover"
              } border-b border-purple-500/20`}
            />

            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-3">
                {proj.tech.map((t, idx) => (
                  <span
                    key={idx}
                    className="text-sm px-3 py-1 bg-purple-500/10 border border-purple-400/20 rounded-full text-purple-300"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <h3 className="text-2xl font-semibold mb-2 text-purple-300">
                {proj.title}
              </h3>

              <p className="text-gray-400 mb-4">{proj.desc}</p>

              {proj.details && (
                <ul className="text-gray-400 mb-4 list-disc list-inside space-y-1 text-sm">
                  {proj.details.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              )}

              {proj.link && (
                <a
                  href={proj.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-purple-400 hover:text-purple-300 transition-colors flex items-center gap-1"
                >
                  {proj.linkLabel ?? "View Project"} →
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      <a
        href="https://github.com/Arriatea"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-14 px-6 py-3 bg-gradient-to-r from-purple-600 to-fuchsia-600 rounded-full text-white font-medium hover:opacity-90 transition"
      >
        Check my GitHub →
      </a>
    </section>
  );
};
