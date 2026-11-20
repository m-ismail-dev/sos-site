import prisma from './prisma.js';

export async function listCategories(req, res) {
    const categories = await prisma.category.findMany();

    if (categories) return res.json({ categories });
    else return res.status(404).json({ message: "No categories where found" })
}

export async function getCategory(req, res) {
    try {
        const category = await prisma.category.findUnique({ where: { id: req.params.id } });
        return res.json({ category })
    } catch (e) {
        if (e.code === 'P2002') return res.status(404).json({ message: "Category not found" });
        throw e;
    }
}


export async function listProviders(req, res) {
    const providers = await prisma.provider.findMany();

    if (providers) return res.json({ providers });
    else return res.status(404).json({ message: "No providers where found" })
}

export async function getProvider(req, res) {
    try {
        const provider = await prisma.provider.findUnique({ where: { id: req.params.id } });
        return res.json({ provider })
    } catch (e) {
        if (e.code === 'P2002') return res.status(404).json({ message: "Category not found" });
        throw e;
    }
}

