import React from "react";
import Paper from "@mui/material/Paper";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTimes } from "@fortawesome/free-solid-svg-icons";
import './legacydetails.css';

const LegacyDetails = ({ detail, onClose }) => {
    return (
        <div className="legacy_details_modal">
            <div className="legacy_header">
                <p className="legacy_notification">
                    <div className={`empty_circle ${detail.Status.toLowerCase()}`}></div>
                    <span className={`legacy_page_notification ${detail.Status.toLowerCase()}`}>{detail.Status}</span>
                </p>
                <button onClick={onClose} className="legacy_close_button">
                    <FontAwesomeIcon icon={faTimes} />
                </button>
            </div>
            <div className="legacy_modal_content">
                <Paper
                    className={`legacy_detail_card ${detail.Status.toLowerCase()}`}
                    sx={{ padding: 1.5 }}
                >
                    <div className="legacy_popup_left">
                        <p className="legacy_detail_row"><strong>Assets:</strong> {detail.detail1}</p>
                        <p className="legacy_detail_row"><strong>Owner:</strong> {detail.detail2}</p>
                        <p className="legacy_detail_row"><strong>Value:</strong> {detail.detail3}</p>
                    </div>
                    <div className="legacy_popup_right">
                        <p className="legacy_detail_row"><strong>Detail:</strong> {detail.detail4}</p>
                        <p className="legacy_detail_row"><strong>Beneficiary:</strong> {detail.detail5}</p>
                    </div>
                </Paper>
            </div>
        </div>
    );
};

export default LegacyDetails;
