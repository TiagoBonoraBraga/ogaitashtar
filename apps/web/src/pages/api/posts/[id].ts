import type { NextApiRequest, NextApiResponse } from 'next'

export default function capturadorDeRequest(req: NextApiRequest, res: NextApiResponse) {
    const id = req.query.id;
    res.status(200).json({ post: id })
}
