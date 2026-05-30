from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class AffiliateDay(BaseModel):
    date: str
    bybit_usdt: float
    bitget_usdt: float
    total_usdt: float
    thb_rate: float
    total_thb: float


class BybitAffiliate(BaseModel):
    today_pending: float
    account_balance: float
    cumulative_usdt: float
    client_usdt: float
    sub_affiliate_usdt: float
    last_updated: datetime
    status: str = "ok"


class BitgetAffiliate(BaseModel):
    today_commission: float
    last_updated: datetime
    status: str = "ok"


class AffiliateSnapshot(BaseModel):
    total_today_thb: float
    total_today_usdt: float
    thb_rate: float
    bybit: BybitAffiliate
    bitget: BitgetAffiliate
    monthly: list[AffiliateDay] = []
