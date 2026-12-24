import { NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import { json, error } from "@/lib/api-helpers";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { projectTypeSlug, selectedModuleIds = [] } = body;

    let basePrice = 4999;
    let baseDays = 5;
    let projectTypeName = "Custom Project";

    if (projectTypeSlug) {
      const typeRecord = await prisma.customProjectType.findUnique({
        where: { slug: projectTypeSlug },
      });
      if (typeRecord) {
        basePrice = typeRecord.basePrice;
        baseDays = typeRecord.baseDays;
        projectTypeName = typeRecord.name;
      }
    }

    let modulesCost = 0;
    let modulesDays = 0;
    const itemizedModules: Array<{ id: string; name: string; category: string; price: number; estDays: number }> = [];

    if (Array.isArray(selectedModuleIds) && selectedModuleIds.length > 0) {
      const dbModules = await prisma.projectModule.findMany({
        where: { id: { in: selectedModuleIds }, isActive: true },
      });

      dbModules.forEach((mod) => {
        modulesCost += mod.price;
        modulesDays += mod.estDays;
        itemizedModules.push({
          id: mod.id,
          name: mod.name,
          category: mod.category,
          price: mod.price,
          estDays: mod.estDays,
        });
      });
    }

    const estimatedTotal = basePrice + modulesCost;
    const estimatedDaysTotal = Math.max(baseDays, Math.ceil(baseDays + modulesDays * 0.5));

    return json({
      success: true,
      data: {
        projectType: projectTypeName,
        basePrice,
        baseDays,
        modulesCost,
        itemizedModules,
        estimatedTotal,
        estimatedDaysTotal,
        suggestedAdvance: Math.round(estimatedTotal * 0.25),
      },
    });
  } catch (e: any) {
    return error(e.message || "Failed to calculate project quote", 400);
  }
}
