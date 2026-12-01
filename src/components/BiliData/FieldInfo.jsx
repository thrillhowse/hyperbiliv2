import { useState } from "react";
import { useDialogModal } from "../../dialog/useDialogModal.js";
import { useLanguage } from "../../context/LanguageContext.jsx";
import { t } from "../../translations.js";

// helpers
import { closeOnBackdrop } from "../../dialog/closeOnBackdrop.js";

export default function FieldInfo({ inputName, index }) {
  const { lang } = useLanguage();

  const [showAgeDialog, setShowAgeDialog] = useState(false);
  const ageDialogRef = useDialogModal(showAgeDialog);
  const ageDialogId = `ageInHoursDialog${index + 1}`;

  const [showTcbDialog, setShowTcbDialog] = useState(false);
  const tcbDialogRef = useDialogModal(showTcbDialog);
  const tcbDialogId = `tcbDialog${index + 1}`;

  const [showTsbDialog, setShowTsbDialog] = useState(false);
  const tsbDialogRef = useDialogModal(showTsbDialog);
  const tsbDialogId = `tsbDialog${index + 1}`;

  if (inputName === "ageInHours") {
    return (
      <>
        <button
          type="button"
          id={`infoBubbleAgeInHours${index + 1}`}
          className="info-trigger"
          data-field="ageInHours"
          aria-label={t[lang].biliData.ageInHours}
          aria-haspopup="dialog"
          aria-controls={ageDialogId}
          onClick={() => setShowAgeDialog(true)}
        >
          <span className="lucide--info info-dialog-btn" aria-hidden="true" />
        </button>
        <dialog
          id={ageDialogId}
          ref={ageDialogRef}
          onCancel={() => setShowAgeDialog(false)}
          onClick={(e) => closeOnBackdrop(e, () => setShowAgeDialog(false))}
        >
          <p className="dialog-title">
            {t[lang].biliData.ageInHoursDialogTitle}
          </p>
          <p className="dialog-text">
            {t[lang].biliData.ageInHoursDialogText1}
          </p>
          <p className="dialog-text">
            {t[lang].biliData.ageInHoursDialogText2}
          </p>
          <button
            type="button"
            className="close-dialog-btn"
            onClick={() => setShowAgeDialog(false)}
          >
            {t[lang].buttons.close}
          </button>
        </dialog>
      </>
    );
  }

  if (inputName === "tcb") {
    return (
      <>
        <button
          type="button"
          id={`infoBubbleTcb${index + 1}`}
          className="info-trigger"
          data-field="tcb"
          aria-label={t[lang].biliData.tcb}
          aria-haspopup="dialog"
          aria-controls={tcbDialogId}
          onClick={() => setShowTcbDialog(true)}
        >
          <span className="lucide--info info-dialog-btn" aria-hidden="true" />
        </button>
        <dialog
          id={tcbDialogId}
          ref={tcbDialogRef}
          onCancel={() => setShowTcbDialog(false)}
          onClick={(e) => closeOnBackdrop(e, () => setShowTcbDialog(false))}
        >
          <p className="dialog-title">{t[lang].biliData.tcbDialogTitle}</p>
          <p className="dialog-text">{t[lang].biliData.tcbDialogText}</p>
          <button
            type="button"
            className="close-dialog-btn"
            onClick={() => setShowTcbDialog(false)}
          >
            {t[lang].buttons.close}
          </button>
        </dialog>
      </>
    );
  }

  if (inputName === "tsb") {
    return (
      <>
        <button
          type="button"
          id={`infoBubbleTsb${index + 1}`}
          className="info-trigger"
          data-field="tsb"
          aria-label={t[lang].biliData.tsb}
          aria-haspopup="dialog"
          aria-controls={tsbDialogId}
          onClick={() => setShowTsbDialog(true)}
        >
          <span className="lucide--info info-dialog-btn" aria-hidden="true" />
        </button>
        <dialog
          id={tsbDialogId}
          ref={tsbDialogRef}
          onCancel={() => setShowTsbDialog(false)}
          onClick={(e) => closeOnBackdrop(e, () => setShowTsbDialog(false))}
        >
          <p className="dialog-title">{t[lang].biliData.tsbDialogTitle}</p>
          <p className="dialog-text">{t[lang].biliData.tsbDialogText}</p>
          <button
            type="button"
            className="close-dialog-btn"
            onClick={() => setShowTsbDialog(false)}
          >
            {t[lang].buttons.close}
          </button>
        </dialog>
      </>
    );
  }
}
