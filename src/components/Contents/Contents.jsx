import React from "react";
import "./Contents.css";
import TextPressure from "../reactbits/TextPressure/TextPressure";
import stroberi from "../../images/stroberi.png";
import jellycioso from "../../images/jellycioso.png";
const Contents = () => {
  return (
    <div className="contents-container" id="my-works">
      <TextPressure
        text="Check my works"
        flex={true}
        alpha={false}
        stroke={false}
        width={true}
        weight={true}
        italic={true}
        textColor="#ffffff"
        strokeColor="#ff0000"
        minFontSize={20}
        maxFontSize={36}
      />

      {/* text left, image right  */}
      <div className="works">
        <div className="works-left">
          <h2>Stroberi Writes</h2>
          <p>
            Stroberi Writes is my latest work. It is a personal blog I built for
            my girlfriend, a passionate lover of literature and linguistic arts.
            The site provides a cozy space for her to share poems, essays, and
            creative writings while showcasing a clean, reader-friendly design
            and smooth performance.
          </p>
        </div>
        <div className="works-right">
          <img
            src={stroberi}
            alt="Screenshot of Stroberi Writes"
            className="project-image"
          />
        </div>
      </div>

      {/* image left, text right */}
      <div className="works reverse">
        <div className="works-right">
          <h2>Jellycioso</h2>
          <p>
            Jellycioso is a school project designed to showcase and market our
            entrepreneurial subject’s signature product—a refreshing buko pandan
            jelly. Built as part of our class requirements, the website
            highlights the product, giving customers a fun and easy way to learn
            about and purchase Jellycioso.
          </p>
        </div>
        <div className="works-left">
          <img
            src={jellycioso}
            alt="Screenshot of Second Project"
            className="project-image"
          />
        </div>
      </div>
    </div>
  );
};

export default Contents;
