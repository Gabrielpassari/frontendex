import './Colecoes.css';

import verao from '../../assets/verao.jpg';
import scarpin from '../../assets/scarpins.jpg';
import bolsas from '../../assets/bolsas.jpg';

export default function Colecoes() {
    return (
        <section className='colecoes'>
            <div className='titulos'>
                <h2>Coleções 2026</h2>
                <p>Tudo o que você precisa para dominar a tendência, exclusivo da MD Calçados.</p>
                <button className='btn'>Comprar agora</button>
            </div>
            <div className='grid-colecoes'>
                <div className='item'>
                    <img src={verao} alt='colecao verao' />
                </div>
                <div className='item grande'>
                    <img src={bolsas} alt='Bolsas' />
                </div>
                <div className='item'>
                    <img src={scarpin} alt='scarpins' />
                </div>
            </div>
        </section>
    );
}