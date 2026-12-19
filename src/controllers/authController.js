import bcrypt from "bcrypt";
import { loginSchema } from "../validator/authValidator.js";
import { formatZodError } from "../validator/zod.js";
import { findUserForLogin } from "../models/auth_model.js";

export const loginHandler = async (req, res) => {
  const validData = loginSchema.safeParse(req.body ?? {});
  if (!validData.success) {
    const error1 = validData.error.issues;
    return res
      .status(400)
      .json({ message: "Validation Failed", errors: formatZodError(error1) });
  }

  const validPhone = validData.data.phone;
  const validPin = validData.data.pin;

  const user = await findUserForLogin(validPhone);

  if (!user || !user.pin_hash) {
    return res.status(401).json({ message: "invalid phone or PIN" });
  }

  const ok = await bcrypt.compare(validPin, user.pin_hash);
  if (!ok) {
    req.log.warn({ userId: user.id }, "login failed:wrong pin ");
    return res.status(401).json({ message: "invalid phone or PIN" });
  }

  if (user.is_active === false) {
    return res.status(403).json({message:"account is deactivated"})
  }

//   storing Session 
req.session.userId = user.id;
req.session.role = user.user_role;


req.log.info({userId:user.id},"user logged in")
res.status(200).json({id : user.id , name: user.user_name ,role: user.user_role})
};

export const logoutHandler = (req, res,next) => {
  req.session.destroy((err) => {
    if (err){
      return next(err)
    }
    res.clearCookie("fieldsite.sid")
    res.status(200).json({message:"Logged out"})
  })
}
