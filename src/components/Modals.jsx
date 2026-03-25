import React from "react";
import { X } from "lucide-react";

function Modals({ isOpen, onClose, children}) {
    if(!isOpen) return null;
    return (
     <div className="fixed inset-0 flex justify-center items-center z-50">
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative bg-white rounded shadow p-6 w-[90%] max-w-md z-10">
            <button className="absolute top-3 right-3" onClick={onClose}>
                <X/>
            </button>
            {children}
        </div>    
     </div>
     )
}

export default Modals;