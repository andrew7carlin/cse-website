import styles from './QuickAnswers.module.css';

// Short Q&A block for the home page (AEO). Built only from facts already on
// the site (FAQ, footer, HVAC page); rendered as visible questions plus
// matching FAQPage JSON-LD.
const faq = [
    {
        q: 'Who is Canyon State Enterprises?',
        a: 'A multi-trade roofing and construction company based in Kingman, AZ, serving Arizona, Nevada, Utah, Colorado, and New Mexico.',
    },
    {
        q: 'Is Canyon State licensed?',
        a: 'Yes. Arizona ROC #353683, and ROC 328713 for HVAC through Canyon State Heating & Cooling. In Nevada, Canyon State Roofing and Stucco LLC holds NV Lic. #0092173 for roofing and siding and #0092174 for stucco. We are bonded and insured.',
    },
];

const QuickAnswers = () => (
    <section className={styles.section} aria-labelledby="quick-answers-heading">
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                    '@context': 'https://schema.org',
                    '@type': 'FAQPage',
                    mainEntity: faq.map(({ q, a }) => ({
                        '@type': 'Question',
                        name: q,
                        acceptedAnswer: { '@type': 'Answer', text: a },
                    })),
                }),
            }}
        />
        <div className={styles.container}>
            <h2 id="quick-answers-heading" className="text-h2">Quick Answers</h2>
            <div className={styles.grid}>
                {faq.map(({ q, a }) => (
                    <div key={q} className={styles.item}>
                        <h3 className={`text-h3 ${styles.question}`}>{q}</h3>
                        <p className={styles.answer}>{a}</p>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

export default QuickAnswers;
