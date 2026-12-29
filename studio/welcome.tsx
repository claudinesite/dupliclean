import {IntentLink} from 'sanity/router'
import {documentId, languages, sections} from './sections'

const steps = [
  ['1', 'Choisissez', 'une section et sa langue.'],
  ['2', 'Modifiez', 'les textes ou les images.'],
  ['3', 'Publiez', 'avec le bouton en bas à droite.'],
]
const card = {background: '#F8F2EA', border: '1px solid #E5D5C6', borderRadius: 8, color: '#3B1D0F', padding: 20}
const button = {background: '#7F3F1F', borderRadius: 6, color: '#FFF6EB', fontSize: 13, padding: '8px 12px', textDecoration: 'none'}

export function Welcome() {
  return <main style={{padding: 'clamp(20px, 4vw, 48px)', maxWidth: 1000, margin: '0 auto', lineHeight: 1.6}}>
    <h1 style={{fontSize: 30, lineHeight: 1.2, margin: '0 0 20px'}}>Que voulez-vous modifier ?</h1>
    <ol style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, listStyle: 'none', padding: 0}}>
      {steps.map(([number, action, detail]) => <li key={number}><strong>{number}. {action}</strong> {detail}</li>)}
    </ol>
    <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: 14, margin: '24px 0'}}>
      {sections.map(section => <section key={section.key} style={card}>
        <strong>{section.title}</strong>
        <p style={{fontSize: 13, margin: '6px 0 14px'}}>{section.description}</p>
        <div style={{display: 'flex', gap: 8}}>
          {languages.map(language => <IntentLink key={language.id} intent="edit" style={button}
            params={{id: documentId(section, language), type: section.type}}>{language.title}</IntentLink>)}
        </div>
      </section>)}
    </div>
    <p>Tant que vous n’avez pas publié, vos changements restent privés. Une fois publiés, ils apparaissent sur le site en une à deux minutes.</p>
    <a href="https://dupliclean.ca/" target="_blank" rel="noopener noreferrer">Voir le site ↗</a>
  </main>
}
