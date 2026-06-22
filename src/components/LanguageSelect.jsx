import { FormControl, Select, MenuItem } from '@mui/material';
import i18n from "../i18n";
import { useEffect, useState } from 'react';

export default function LanguageSelect() {
  const [lang, setLang] = useState(i18n.language);

  useEffect(() => {
    const handleChange = (lng) => {
      setLang(lng);
    };

    i18n.on("languageChanged", handleChange);

    return () => {
      i18n.off("languageChanged", handleChange);
    };
  }, []);

  return (
    <FormControl size="small" sx={{ minWidth: 100 }}>
      <Select
        labelId="lang-label"
        value={lang}
        size="small"
        sx={{
          color: 'white'
        }}
        onChange={(e) => {
          i18n.changeLanguage(e.target.value);
        }}
      >
        <MenuItem value="en">en</MenuItem>
        <MenuItem value="ru">ru</MenuItem>
        <MenuItem value="az">az</MenuItem>
      </Select>
    </FormControl>
  );
}