import { createContext, useContext, useState } from "react";
import { dizionario } from "@/data/dizionario";

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
    const [lingua, setLingua] = useState("it");

    return (
        <LanguageContext.Provider value={{ lingua, setLingua }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const contex = useContext(LanguageContext);

    if (!contex) {
        throw new Error("useLanguage deve essere usato dentro LanguageProvider");
    }

    const { lingua, setLingua } = contex;
    const traduzione = dizionario[lingua];

    return { lingua, setLingua, traduzione };
}

export default LanguageContext;