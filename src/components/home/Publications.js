
import React from 'react';
import './Publications.css';
import ScrollReveal from 'scrollreveal';

class Publications extends React.Component {
    constructor(props) {
        super(props);
        this.pubbox1 = React.createRef();
        this.pubbox2 = React.createRef();
        this.pubbox3 = React.createRef();
    }

    componentDidMount() {
        const config = {
            reset: false,
            distance: '60px',
            duration: 1000,
            delay: 50,
            origin: 'top',
            easing: 'ease-in-out',
        };

        ScrollReveal(config);
        ScrollReveal().reveal(this.pubbox1.current);
        ScrollReveal().reveal(this.pubbox2.current, { origin: 'left', delay: 100 });
        ScrollReveal().reveal(this.pubbox3.current, { origin: 'left', delay: 500 });
    }

    render() {
        return (
            <>
                <div className='publication-header' ref={this.pubbox1}>
                    <h4>PUBLICATIONS</h4>
                    <div id='hr'></div>
                    <div id='bold-sec-hr'></div>
                </div>

                <div className='publication-content'>
                    <ol>
                        <li>
                            Does clustering of DNA barcodes agree with botanical classification directly at high taxonomic levels? Trees in French Guiana as a case study.
                            Co-authored with Nathalie Peyrard and Alain Franc.
                            <a href="https://doi.org/10.1111/1755-0998.13579" target="_blank" rel="noopener noreferrer">
                                (Molecular Ecology Resources, 2022)
                            </a>
                        </li>

                        <br />

                        <li>
                            Computing SBM marginals with TT decomposition.
                            Co-authored with Nathalie Peyrard, Alain Franc and Olivier Coulaud.
                            <a href="https://inria.hal.science/hal-04394024" target="_blank" rel="noopener noreferrer">
                                (ESAIM: Probability and Statistics)
                            </a>
                        </li>

                        <br />

                        <li>
                            <strong>PhD Thesis:</strong> Tensor-Train approach for inference in stochastic block models: application to biodiversity characterization.
                            Doctoral thesis defended in 2023 at the University of Bordeaux.
                            <a href="https://theses.fr/2023BORD0023" target="_blank" rel="noopener noreferrer">
                                (Thesis manuscript)
                            </a>
                        </li>
                    </ol>
                </div>
            </>
        );
    }
}

export default Publications;
