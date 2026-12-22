package model;

import java.sql.*;
import java.text.*;
import oxlistlib.oxlistlib;

public class MasterTopicBean
{
    private int code;
    private String name;
    private String entUsr;	/*	"Entry By" User	*/
    private String entDate;	/*	"Entry On" Date */
    private Connection cn;

    public MasterTopicBean() {
		connectCon();
    }

    private void connectCon()
    {
		/*	Get the Connection from oxlistlib */
        cn = oxlistlib.getOracleConnection();
	}

	private void releaseCon()
	{
		/*	Release the Connection */
		cn = oxlistlib.getOracleConnection();
	}

    public int getCode() {
        return code;
    }

    public void setCode(int code) {
        this.code = code;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEntUsr() {
		return entUsr;
   	}

	public void setEntUsr(String entUsr) {
		this.entUsr = entUsr;
    }

    public String getEntDate() {
		return entUsr;
	}

	public void setEntDate(String entDate) {
		this.entDate = entDate;
    }

    public boolean save()
    {
        boolean status = false;


        PreparedStatement ps = null;
        try
        {
			SimpleDateFormat parser = new SimpleDateFormat("MM/dd/yyyy");
			java.util.Date dt = parser.parse(entDate);

        	ps=cn.prepareStatement("insert into MASTERSUB_MSTR values(?,?,?,?) ");
			ps.setInt(1,code);
			ps.setString(2,name);
			ps.setString(3,entUsr);
			ps.setDate(4,new java.sql.Date(dt.getTime()));
			int res=ps.executeUpdate();
			if(res>0)
				status = true;
			ps.close( );
			cn.close( );
		}catch(SQLException se){
			System.out.println("SQL Exception raised in save():\n"+se.getMessage());
			status = false;
		}
		catch(Exception se){
			System.out.println("General Exception raised save():\n"+se.getMessage());
			status = false;
		}
        return status;
    }
}
