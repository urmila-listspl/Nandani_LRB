package auditClasses;


import java.sql.*;
import java.util.*;
//import commonClasses.*;


public class AudBatchData
{
   String audbatcd,audtype,audfrmdt,audtodt;


   public AudBatchData(){}
   public AudBatchData(String audbatcd1,String audtype1,String audfrmdt1, String audtodt1)
   {
	 audbatcd=audbatcd1;
	 audtype=audtype1;
	 audfrmdt=audfrmdt1;
	 audtodt=audtodt1;
   }
   public String getAudbatcd(){return audbatcd;}
   public String getAudtype(){return audtype;}
   public String getAudfrmdt(){return audfrmdt;}
   public String getAudtodt(){return audtodt;}
   public void setAudbatcd(String newAudbatcd){audbatcd=newAudbatcd;}
   public void setAudtype(String newAudtype){audtype=newAudtype;}
   public void setAudfrmdt(String newAudfrmdt){audfrmdt=newAudfrmdt;}
   public void setAudtodt(String newAudtodt){audtodt=newAudtodt;}
}