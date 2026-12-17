
import React, { useState } from 'react';
import emailjs from 'emailjs-com';
import Swal from 'sweetalert2';
import './RecruitmentForm.css';


const SERVICE_ID = "service_udc4bko";
const TEMPLATE_ID = "template_f9118ko";
const PUBLIC_KEY = "kIklm12lVa5eWXItT";

function RecruitmentForm() {
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);

        emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, e.target, PUBLIC_KEY)
            .then(() => {
                Swal.fire('Merci !', 'Votre proposition a bien été transmise.', 'success');
                e.target.reset();
            })
            .catch((error) => {
                console.error(error);
                Swal.fire('Erreur', 'Impossible d’envoyer le formulaire.', 'error');
            })
            .finally(() => setLoading(false));
    };

    return (
        <div className="recruitment-page">
            <div className="recruitment-container">

                <header className="recruitment-header">
                    <h1>Préqualification d'une opportunité</h1>

                    <div className="recruitment-divider"></div>

                    <p>
                        À la suite de plusieurs expériences de recrutement peu concluantes,
                        notamment des processus comportant plusieurs entretiens qui aboutissent
                        finalement à des propositions salariales très inférieures à mes
                        prétentions, ou à des opportunités ne correspondant pas à mon périmètre
                        de recherche, j'ai décidé de faire évoluer ma manière de traiter
                        les sollicitations.
                    </p>

                    <p>
                        Afin d'éviter les pertes de temps de part et d'autre, je demande
                        désormais quelques informations préalables sur le poste, notamment
                        concernant la rémunération, le contrat et les conditions de travail.
                    </p>

                    <p>
                        Merci de prendre quelques minutes pour compléter ce formulaire.
                    </p>
                </header>

                <form onSubmit={handleSubmit} className="recruitment-form">

                    <div className="form-section">
                        <h2>Informations sur le recruteur</h2>

                        <div className="form-group">
                            <label>Entreprise / Cabinet *</label>
                            <input name="recruiter_company" required placeholder="Nom de l'entreprise" />
                        </div>

                        <div className="form-group">
                            <label>Nom du recruteur *</label>
                            <input name="recruiter_name" required placeholder="Nom et prénom" />
                        </div>

                        <div className="form-group">
                            <label>Adresse email professionnelle *</label>
                            <input name="recruiter_email" type="email" required placeholder="email@entreprise.com" />
                        </div>
                    </div>

                    <div className="form-section">
                        <h2>Informations sur le poste</h2>

                        <div className="form-group">
                            <label>Intitulé du poste *</label>
                            <input name="job_title" required placeholder="Ex : AI Engineer" />
                        </div>

                        <div className="form-group">
                            <label>Type de contrat *</label>
                            <select name="contract_type" required defaultValue="">
                                <option value="" disabled>Sélectionner</option>
                                <option value="CDI">CDI</option>
                                <option value="CDD">CDD</option>
                                <option value="Freelance">Freelance</option>
                                <option value="Autre">Autre</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Salaire fixe brut annuel (€) *</label>
                            <input name="salary" type="number" min="0" required placeholder="Ex : 48000" />
                        </div>

                        <div className="form-group">
                            <label>Localisation et télétravail *</label>
                            <input name="location_remote" required placeholder="Ex : Bordeaux, 2 jours de télétravail" />
                        </div>
                    </div>

                    <div className="form-section">
                        <h2>Description de l'opportunité</h2>

                        <div className="form-group">
                            <label>Missions, environnement technique, équipe et compétences recherchées *</label>
                            <textarea name="job_description" rows="5" required placeholder="Décrivez brièvement le poste..." />
                        </div>
                    </div>

                    <p className="required-note">* Champs obligatoires</p>

                    <button type="submit" disabled={loading}>
                        {loading ? 'Envoi en cours...' : 'Envoyer les informations'}
                    </button>

                </form>
            </div>
        </div>
    );
}

export default RecruitmentForm;
