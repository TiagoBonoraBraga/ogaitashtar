import type { HomeCard } from '@/types/card'
import kafofo from '../../public/images/logoKafofo623x623.jpg'
import morro from '../../public/images/maqFoto623x623.jpg'
import contato from '../../public/images/contatoDesenho623x623.jpg'

export const cards: HomeCard[] = [
    {
        image: kafofo,
        title: "Conheça minha discografia!",
        description: "Acompanhe todos os lançamento da minha carreira da Psicodelia ao Heavy Metal",
        link: '/productions'
    },
    {
        image: morro,
        title: "Galeria de fotos diversas!",
        description: "Conheça todas as atividades musicais e esportivas que desenvolvo",
        link: '/gallery'
    },
    {
        image: contato,
        title: "Entre em contato comigo!",
        description: "Entre em contato comigo, deixe um mensagem, Bora bater um papo!",
        link: '/contact'
    },
]
