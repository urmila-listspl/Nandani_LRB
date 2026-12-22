import java.sql.*;
import java.util.*;

public class getAuthorityString
{
   public static String querytoPass = "";
   public static String authorityString = "";
   
   public static String getValues(String programCode, String userCode, Connection conn)
   {
      querytoPass = "select pua_authstr from prgusrauth_exp_gen where pua_code = '" +programCode + "' and pua_user = '" + userCode+"'";
      // call database engine by passing above query
      // handle in try catch block
//      dbEngine.fetchValues(querytoPass, conn);
      return authorityString;
   }
}