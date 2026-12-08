import { 
    findAllSites ,
    findSiteById
} from "../models/site_model.js"
import { parseId } from "../validator/idValidator.js";

export const getSites = async (req,res)=>
{
    const siteData = await findAllSites();
    res.json(siteData);
}

export const getSiteById = async(req,res) =>{
    const id = parseId(req.params.id);
    if(id === null){
        return res.status(400).json({message:"Invalid site id"})
    }
    const getData = await findSiteById(id)
    if (!getData){
        return res.status(404).json({message:"Site not found"})
    }

    res.json(getData);
}