import {
  findAllSites,
  findSiteById,
  createSite,
  updateSite,
} from "../models/site_model.js";
import { parseId } from "../validator/idValidator.js";
import { formatZodError } from "../validator/zod.js";
import { siteSchema } from "../validator/siteValidator.js";

export const getSites = async (req, res) => {
  const siteData = await findAllSites();
  res.json(siteData);
};

export const getSiteById = async (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({ message: "invalid site id" });
  }
  const getData = await findSiteById(id);
  if (!getData) {
    return res.status(404).json({ message: "site not found" });
  }

  res.json(getData);
};

export const createSiteHandler = async (req, res) => {
  const createSiteResult = siteSchema.safeParse(req.body ?? {});
  if (!createSiteResult.success) {
    const error1 = createSiteResult.error.issues;
    return res
      .status(400)
      .json({ message: "validation failed", errors: formatZodError(error1) });
  }

    const validData = createSiteResult.data;
    const site = await createSite({
      name: validData.name,
      location: validData.location,
    });
    res.status(201).json(site);
  }
export const updateSiteHandler = async (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({ message: "invalid site id" });
  }

  const siteResult = siteSchema.safeParse(req.body ?? {});
  if (!siteResult.success) {
    const error1 = siteResult.error.issues;
    return res
      .status(400)
      .json({ message: "validation failed", errors: formatZodError(error1) });
  }
  const validData = siteResult.data;
  const updateSiteData = await updateSite(id, {
    name: validData.name,
    location: validData.location,
  });

  if (!updateSiteData) {
    return res.status(404).json({ message: "site not found" });
  }

  res.status(200).json(updateSiteData);
};
