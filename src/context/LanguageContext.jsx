import { createContext, useContext, useState, useEffect } from "react";
import { dizionario } from "@/data/dizionario";
import { LINGUA_PREDEFINITA } from "@/data/lingue";

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
    const [lingua, setLingua] = useState(LINGUA_PREDEFINITA);

    useEffect(() => {
        document.documentElement.lang = lingua;
    }, [lingua]);


    return (
        <LanguageContext.Provider value={{ lingua, setLingua }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);

    if (!context) {
        throw new Error("useLanguage deve essere usato dentro LanguageProvider");
    }

    const { lingua, setLingua } = context;
    const traduzione = dizionario[lingua];

    return { lingua, setLingua, traduzione };
}

