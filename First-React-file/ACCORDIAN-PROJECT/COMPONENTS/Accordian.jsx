import { useEffect, useState } from "react";
import FAQ from "../API-DATA/FAQ.json";
import { Faq } from "./FAQDATA";
export const Accordian = () => {
  const [data, setData] = useState([]);
  const [active, setActive] = useState(false);

  useEffect(() => {
    setData(FAQ);
  }, []);

  const handleshowbutton = (id) => {
    setActive((prev) => (prev === id ? false : id));
  };

  return (
    <>
      <section className="main-section">
        <h1>Hello Accordian</h1>
        <ul className="section-Accordian">
          {data.map((curelement) => {
            return (
              <Faq
                key={curelement.id}
                FAQDATA={curelement}
                active={active === curelement.id}
                onToggle={() => {
                  handleshowbutton(curelement.id);
                }}
              />
            );
          })}
        </ul>
      </section>
    </>
  );
};
