# Referencias oficiales

La versión vigente de OWASP Top 10 es **2025**. OWASP ASVS estable es **5.0.0**. Las asociaciones de capítulo son guías didácticas; consulta requisitos específicos en la versión publicada de ASVS.

- [OWASP Top 10:2025 — proyecto oficial](https://owasp.org/projects/top-ten/)
- [Categorías OWASP Top 10:2025](https://owasp.org/Top10/2025/)
- [OWASP ASVS](https://asvs.owasp.org/)
- [OWASP Top 10 y programa moderno de seguridad](https://top10.owasp.org/2025/0x03_2025-Establishing_a_Modern_Application_Security_Program/)

| Dominio | Mapeo de capítulos ASVS 5.0 recomendado |
|---|---|
| A01 Broken Access Control | V8 Authorization |
| A02 Security Misconfiguration | V13 Configuration |
| A03 Software Supply Chain Failures | V1 Architecture and Design, V15 Secure Coding and Architecture |
| A04 Cryptographic Failures | V11 Cryptography, V12 Secure Communication, V14 Data Protection |
| A05 Injection | V5 Validation, Sanitization and Encoding |
| A06 Insecure Design | V1 Architecture and Design, V2 Validation and Business Logic |
| A07 Authentication Failures | V6 Authentication, V7 Session Management, V9 Self-contained Tokens |
| A08 Software or Data Integrity Failures | V10 OAuth and OIDC, V15 Secure Coding and Architecture |
| A09 Security Logging and Alerting Failures | V16 Security Logging and Error Handling |
| A10 Mishandling of Exceptional Conditions | V16.5 Error Handling |

Top 10 es un documento de concienciación, no una lista exhaustiva de controles ni una garantía de detección automática. El taller usa SAST para reconocer patrones, revisión de diseño y una simulación manual tipo DAST. Los requisitos exactos deben consultarse en ASVS oficial.
