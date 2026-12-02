"""
Translation Service.

Provides translation from Devanagari/Marathi text to Hindi and English.

Architecture:
    Recognized Devanagari/Marathi → Hindi Translation → English Translation

Translation is treated as a SEPARATE stage from recognition,
matching the research paper's explicit pipeline separation.
"""

from typing import Dict, Optional
from app.config import settings


class TranslationService:
    """
    Abstraction for text translation.

    Supports multiple backends:
        - "demo": Returns clearly labelled demo translations
        - "google": Google Translate API (future)
        - "azure": Azure Translator (future)
        - "argos": Argos Translate offline (future)
    """

    def __init__(self):
        self.provider = settings.TRANSLATION_PROVIDER
        self.is_demo = self.provider == "demo"

    def translate_to_hindi(self, marathi_text: str) -> Dict[str, str]:
        """
        Translate Marathi/Devanagari text to Hindi.

        For the MVP, Marathi and Hindi share the Devanagari script and
        have significant lexical overlap. In demo mode, the text is
        returned with a note about the linguistic similarity.

        Args:
            marathi_text: Recognized Devanagari text.

        Returns:
            Dictionary with translated text and metadata.
        """
        if not marathi_text or not marathi_text.strip():
            return {
                "text": "",
                "provider": self.provider,
                "is_demo": self.is_demo,
                "note": "No text to translate.",
            }

        if self.is_demo:
            # Marathi and Hindi share Devanagari script.
            # For demo, return the same text with a disclaimer.
            return {
                "text": marathi_text,
                "provider": "demo",
                "is_demo": True,
                "note": (
                    "Demo translation — Marathi and Hindi share the "
                    "Devanagari script with significant lexical overlap. "
                    "A production system would use a neural machine "
                    "translation model for accurate Marathi→Hindi translation."
                ),
            }

        # Future: real translation providers
        return self._translate_with_provider(marathi_text, "mr", "hi")

    def translate_to_english(self, marathi_text: str) -> Dict[str, str]:
        """
        Translate Marathi/Devanagari text to English.

        Args:
            marathi_text: Recognized Devanagari text.

        Returns:
            Dictionary with translated text and metadata.
        """
        if not marathi_text or not marathi_text.strip():
            return {
                "text": "",
                "provider": self.provider,
                "is_demo": self.is_demo,
                "note": "No text to translate.",
            }

        if self.is_demo:
            return {
                "text": self._demo_english_translation(marathi_text),
                "provider": "demo",
                "is_demo": True,
                "note": (
                    "Demo translation — This is a placeholder English "
                    "translation. A production system would use a neural "
                    "machine translation model (e.g., IndicTrans, Google "
                    "Translate) for accurate Marathi→English translation."
                ),
            }

        # Future: real translation providers
        return self._translate_with_provider(marathi_text, "mr", "en")

    def _demo_english_translation(self, text: str) -> str:
        """
        Provide a basic demo English translation.

        Uses a small lookup table for common demo phrases.
        Returns a placeholder for unrecognized text.
        """
        demo_translations = {
            "श्रीगणेशाय नमः": "Salutations to Lord Ganesha",
            "हे मोडी लिपीतील लेखन आहे": "This is writing in Modi script",
            "छत्रपती शिवाजी महाराज": "Chhatrapati Shivaji Maharaj",
            "महाराष्ट्राचा इतिहास": "History of Maharashtra",
            "स्वराज्य हा माझा जन्मसिद्ध हक्क आहे": "Swarajya is my birthright",
            "पुणे शहरातील ऐतिहासिक दस्तऐवज": "Historical document from the city of Pune",
            "मराठा साम्राज्याचे प्रशासकीय पत्र": "Administrative letter of the Maratha Empire",
            "पेशवाई कालखंडातील अभिलेख": "Records from the Peshwa era",
        }

        if text in demo_translations:
            return demo_translations[text]

        return "[Demo English translation placeholder — replace with real NMT]"

    def _translate_with_provider(self, text: str, source_lang: str,
                                  target_lang: str) -> Dict[str, str]:
        """
        Translate using a configured provider.

        This is a stub for future integration with real translation APIs.
        """
        return {
            "text": "",
            "provider": self.provider,
            "is_demo": False,
            "note": f"Translation provider '{self.provider}' not yet configured.",
        }


# Singleton instance
translation_service = TranslationService()
