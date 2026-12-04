import { useLanguage } from "../../context/LanguageContext.jsx";
import { t } from "../../translations.js";

export default function TotalSerumBili({
  index,
  tsb,
  setBiliData,
  tsbErrorKey,
}) {
  const { lang } = useLanguage();

  const handleTsbChange = (tsbInput) => {
    // Reset tsb for this entry and clear any existing errors
    setBiliData((prevData) => {
      return prevData.map((entry, i) => {
        if (i === index) {
          return { ...entry, tsb: "", errors: { ...entry.errors, tsb: null } };
        }
        return entry;
      });
    });

    const raw = tsbInput.value;

    if (raw === "") return;

    if (!/^\d+$/.test(raw)) {
      setBiliData((prevData) => {
        return prevData.map((entry, i) => {
          if (i === index) {
            return {
              ...entry,
              tsb: "",
              errors: { ...entry.errors, tsb: "tsbErrorMsg" },
            };
          }
          return entry;
        });
      });
      return;
    }

    const tsbValue = Number(raw);

    if (!Number.isSafeInteger(tsbValue) || tsbValue < 1) {
      setBiliData((prevData) => {
        return prevData.map((entry, i) => {
          if (i === index) {
            return {
              ...entry,
              tsb: "",
              errors: { ...entry.errors, tsb: "tsbErrorMsg" },
            };
          }
          return entry;
        });
      });
      return;
    }

    // Update state with valid tsb input
    const newTsb = tsbValue;
    setBiliData((prevData) => {
      return prevData.map((entry, i) => {
        if (i === index) {
          return {
            ...entry,
            tsb: newTsb,
            errors: { ...entry.errors, tsb: null },
          };
        }
        return entry;
      });
    });
  };

  return (
    <div className="entry-input-item" data-field="tsb">
      <div className="input-label">
        <label htmlFor={`tsb${index + 1}`} className="input-label-text">
          <span className="lucide--droplet container-icon"></span>
          {t[lang].biliData.tsb}
        </label>
      </div>
      <input
        type="number"
        id={`tsb${index + 1}`}
        className={`tsb-input bili-table-data width-100 ${tsbErrorKey ? "input-error" : ""}`}
        name={`tsb${index + 1}`}
        min="1"
        step="1"
        value={tsb}
        onChange={(e) => handleTsbChange(e.target)}
        onWheel={(e) => e.currentTarget.blur()}
      />
      {tsbErrorKey && (
        <p className="input-error-text">{t[lang].error[tsbErrorKey]}</p>
      )}
    </div>
  );
}
