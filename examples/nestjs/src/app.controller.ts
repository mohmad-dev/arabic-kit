import { Body, Controller, Get, HttpCode, Post } from "@nestjs/common";
import { ArabicService } from "./arabic.service";

@Controller()
export class AppController {
  constructor(private readonly arabic: ArabicService) {}

  // POST /validate {"nationalId":"29901150101234","mobile":"0101 234 5678"} (synthetic)
  @Post("validate")
  @HttpCode(200)
  validate(@Body() body: { nationalId?: unknown; mobile?: unknown }) {
    const nationalId = typeof body?.nationalId === "string" ? body.nationalId.trim() : "";
    const mobile = typeof body?.mobile === "string" ? body.mobile.trim() : "";
    return this.arabic.validate(nationalId, mobile);
  }

  @Get("invoice")
  invoice() {
    return this.arabic.invoice();
  }
}
