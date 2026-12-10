
import "../styles/WhatsAppButton.css";
import { FaWhatsapp } from "react-icons/fa";

function WhatsAppButton() {

    return (
        <div>

            <a
                href={`https://wa.me/923131070322`}
                className="whatsapp-btn"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with us on WhatsApp"
            >
                <FaWhatsapp />
            </a>
        </div>
    );
}

export default WhatsAppButton;
