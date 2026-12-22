SELECT mth_agnsttranid FROM moneytranhdr
WHERE mth_agnsttranid IN (SELECT mth_tranid FROM moneytranhdr)
AND mth_custcode=%mth_custcode and mth_trandt=%mth_trandt;


SELECT mth_agnsttranid FROM moneytranhdr
WHERE mth_custcode IN (SELECT ivh_custcode FROM invoicehdr)
AND mth_trandt IN (SELECT ivh_invdt FROM invoicehdr);

<lovquery id="mtLossOfBooking">
		<query>SELECT mth_agnsttranid FROM moneytranhdr WHERE mth_agnsttranid IN (SELECT mth_tranid FROM moneytranhdr)
				AND mth_custcode=%mth_custcode and mth_trandt=%mth_trandt</query>
		<colhead>Transaction ID</colhead>
		<colwidth>150,250</colwidth>
		<colalign>left,left</colalign> 
</lovquery>