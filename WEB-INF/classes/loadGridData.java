
import java.sql.*;
import javax.servlet.ServletException;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;
import com.dhtmlx.connector.*;
/**
 * The Class BasicConnector.
 */
public class loadGridData extends  ThreadSafeConnectorServlet{
	@Override
	protected void configure(HttpServletRequest req, HttpServletResponse res)
	{
		try
		{
			//obtain DB connection
			HttpSession session=req.getSession();
			Connection conn=(java.sql.Connection)session.getAttribute("p_conn");

			String queryStr=(String) req.getParameter("queryStr");
			String gridLabel=(String) req.getParameter("gridLabel");
			GridConnector gridConn = new GridConnector(conn,DBType.Oracle);
            gridConn.servlet(req, res);
			//ThreadSafeConnector gridConn = new ThreadSafeConnector(conn,DBType.Oracle);
			System.out.println("\nIn Load Grid Data1 :-"+queryStr+" "+gridLabel+" "+conn+" gridConn "+gridConn);

			if(gridConn.is_select_mode())
			{
				//code for loading data

				System.out.println("In Load Grid Data2 :-"+queryStr+" "+gridLabel+" "+conn+" gridConn "+gridConn);

				gridConn.render_sql(queryStr, "id" ,gridLabel);

				System.out.println("In Load Grid Data3 :-"+queryStr+" "+gridLabel+" "+conn+" gridConn "+gridConn);

			}//end if(gridConn.is_select_mode())
		}
		catch (Throwable e)
		{

            System.out.println("\nDebug: "+e.getClass()+"\nDebug: "+e.getMessage()+"\n");e.printStackTrace();
		}

	}//end protected void configure()
}

/*
Conector.java
public class Conector extends ThreadSafeConnectorServlet  {

@Override
protected void configure(HttpServletRequest req, HttpServletResponse res) {
   Connection conn = null;
    try {
        Class.forName("com.mysql.jdbc.Driver").newInstance();
        conn = DriverManager.getConnection("jdbc:mysql://localhost:3306/test", "root", "");
    } catch (Throwable e) {
        e.printStackTrace();
    }

    JSONGanttConnector gantt = new JSONGanttConnector(conn, DBType.MySQL);
    gantt.servlet(req, res);

    gantt.mix("open", "1");

 gantt.enable_order("sortorder");
 gantt.render_links("gantt_links", "id", "source,target,type");

 gantt.render_table("gantt_tasks", "id", "start_date,duration,text,progress,sortorder,parent");

}
}
*/