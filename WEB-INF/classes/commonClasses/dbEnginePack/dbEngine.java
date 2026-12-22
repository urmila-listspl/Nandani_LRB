/*
 * dbEngine.java
 *
 * Created on January 1, 2003, 5:14 AM
 */

/**
 *
 * @author  ADMINISTRATOR
 */
package commonClasses.dbEnginePack ;

import java.sql.*;
import java.util.*;

public class dbEngine
{
    public static String fetchValues(String queryString, Connection conn) throws Exception
    {
        String dbcolnmArray[];
        String returnString = "";
        int cnt=0;
        String singlecolumnValue = "";
        String splitchar1=new String("~".getBytes("ISO-8859-1"),"UTF-8");
        String splitchar2=new String("#".getBytes("ISO-8859-1"),"UTF-8");
        queryString=" "+queryString;
//System.out.println(" queryString :"+queryString);
        PreparedStatement ps = conn.prepareStatement(queryString);
		if(queryString.toLowerCase().indexOf(" delete ")!=-1 || queryString.toLowerCase().indexOf(" update ")!=-1 || queryString.toLowerCase().indexOf(" insert ")!=-1)
		{
		    cnt=ps.executeUpdate();
            conn.commit();
            returnString=cnt+"";
			return returnString;
		}
        ResultSet rs=ps.executeQuery();
        ResultSetMetaData rsmd= rs.getMetaData();
        String colnames=new String();
        for(int i=1;i<=rsmd.getColumnCount();i++)
                {
                    if (colnames.equals(""))
                    {
                    colnames=rsmd.getColumnName(i);
                    }
                    else
                    {
                        colnames=colnames+","+rsmd.getColumnName(i);
                    }
                 }

//        String colnames = queryString.substring(queryString.indexOf(" "), queryString.indexOf("from"));
        dbcolnmArray = colnames.split(",");
//		System.out.println(" queryString "+queryString);
        int totRows = 0;
        try
        {
            ps = conn.prepareStatement(queryString);
            rs = ps.executeQuery();
            while (rs.next())
            {
                for (int j=0;j<(dbcolnmArray.length);j++)
                {
                    singlecolumnValue = rs.getString(j+1);
                    returnString = returnString + singlecolumnValue + splitchar1;
                }
               returnString = returnString.substring(0, returnString.length()-1);
                returnString = returnString + splitchar2;
//			System.out.println("returnString ==> "+returnString);

            }
            returnString = returnString.substring(0, returnString.length()-1);

            rs.close();
            ps.close();
         //   PreparedStatement ps10 = conn.prepareStatement("Insert into States_mst(STM_CODE, STM_NAME) values('"+"555"+"','"+returnString+"')");
		//ps10.executeUpdate();
        }
        catch (Exception e)
        {
			System.out.println("Exception For FetchValues ==> "+e.toString());
            return " fetchValues -> "+e;
        }

//		System.out.println("ReturnString From FetchValues ==> "+returnString);


        return returnString;
    }
}
