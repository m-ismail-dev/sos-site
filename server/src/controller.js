import prisma from './prisma.js';

export async function listCategories(req, res) {
    const categories = await prisma.category.findMany({
        include: {
            providers: true,
            emergencies: {
                include: {
                    instructions: { orderBy: { order: 'asc' } },
                    providers: true
                },
                orderBy: { name: 'asc' }
            }
        }
    });

    res.json({ categories });
}

export async function getCategory(req, res) {
    const category = await prisma.category.findUnique({ where: { id: req.valid.params.id }, include: { providers: true } });
    if (category) return res.json({ category })
    return res.status(404).json({ message: "Category not found" });
}

export async function listProviders(req, res) {
    const providers = await prisma.provider.findMany();

    if (providers) return res.json({ providers });
    else return res.status(404).json({ message: "No providers where found" })
}

export async function getProvider(req, res) {
    const provider = await prisma.provider.findUnique({ where: { id: req.valid.params.id } });
    if (provider) return res.json({ provider })
    return res.status(404).json({ message: "provider not found" });
}
