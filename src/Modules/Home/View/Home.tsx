import { useTranslation } from "react-i18next";

const Home = () => {
  const { t } = useTranslation();
  return (
    <section className="home">
      <video
        src="/public/video.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="video"
        style={{ width: "100%" }}
      />
      <h1 className="home-title">{t("home.welcomeFonderDashboard")}</h1>
    
    </section>
  );
};

export default Home;
