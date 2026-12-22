package updateExamSession;

import java.lang.*;
import java.sql.*;
import java.io.*;
import java.io.BufferedReader.*;
import java.io.BufferedWriter.*;
class MyThread extends Thread
{
		//Thread thread;
		private volatile boolean stop = false;
		java.sql.Connection cn=null;
		PreparedStatement ps=null;
		ResultSet rs=null,rs1=null,rs2=null;
	 	Statement st=null;
		String restm=new String();
		int interval,i;
		//String ctr=new String();
		int ctr,time,j;
		String paper=new String();
		public MyThread(int cntr,String papercode)
		{
				System.out.println("In thread");
				//thread = new Thread(this);
				ctr=cntr;
				paper=paper+papercode;

				try
				{
						Class.forName("sun.jdbc.odbc.JdbcOdbcDriver");
	 					cn=java.sql.DriverManager.getConnection("jdbc:odbc:xe","oxuniversity","oxuniversity");
				}
				catch(Exception e)
				{
						System.out.println("in exception");
						System.out.println(e.getMessage());
						e.printStackTrace();
				}
				System.out.println("AFTER CONNECTION");
		}

		//Begin execution of new thread.
		public void run()
		{
				try
				{
						System.out.println("In run");
						System.out.println("BEFORE CONNECTION");


				 		ps=cn.prepareStatement("select PGHX_TIMEINMIN from PAPERGEN_HDR_OEX "+
						" where PGHX_CODE=?");
				 		ps.setString(1,paper);
				 		rs2=ps.executeQuery();
						if(rs2.next())
				 		{
								time=rs2.getInt(1);
						}

						ps=cn.prepareStatement("select CMX_VAL from CONFIG_MSTR_OEX where CMX_CD='REFRESH_TIME'");
						rs1=ps.executeQuery();
						if(rs1.next())
						{
								interval=Integer.parseInt(rs1.getString(1));
						}

						i=interval/60000;
						j=time;
						while (!stop && j>=0)
						{
							System.out.println("Before sleep");

							sleep(interval);
		    			    st=cn.createStatement();
             				rs=st.executeQuery("select to_char(SYSDATE,'dd/mm/yyyy hh24:mi:ss') from dual");
			  				if(rs.next())
			  				{
			   					restm=rs.getString(1);
			   				}
						    st.close();

							System.out.println("skamps"+restm);

							ps=cn.prepareStatement("update EXAMSESSION_TRN_OEX set ESTX_SERVERRESTIME=TO_DATE(?,'dd/mm/yyyy hh24:mi:ss'),ESTX_REMTM=ESTX_REMTM-? where ESTX_CENTERCD=? and ESTX_PAPERCD=?");
							ps.setString(1,restm);
							ps.setInt(2,i);
							ps.setInt(3,ctr);
							ps.setString(4,paper);
							ps.executeUpdate();
							ps.close();

							System.out.println("After sleep");
							j-=i;

						}

						System.out.println("After end");
						st=cn.createStatement();
		   				rs=st.executeQuery("select to_char(SYSDATE,'dd/mm/yyyy hh24:mi:ss') from dual");
						if(rs.next())
						{
								restm=rs.getString(1);
						}
						st.close();
						//System.out.println("skamps"+restm);
						ps=cn.prepareStatement("update SUPACTVT_TRN_OEX set STX_EXAMEND='Y',STX_EXAMENDTM=TO_DATE(?,'dd/mm/yyyy hh24:mi:ss'),STX_EXAMSTATUS='Exam Ended' where STX_CENTERCD=? and STX_PAPERCD=?");
						ps.setString(1,restm);
						ps.setInt(2,ctr);
						ps.setString(3,paper);
						ps.executeUpdate();
						ps.close();

						ps=cn.prepareStatement("update EXAMSESSION_TRN_OEX set ESTX_EXAMSTATUS='Exam Ended' where ESTX_CENTERCD=? and ESTX_PAPERCD=?");

						ps.setInt(1,ctr);
						ps.setString(2,paper);
						ps.executeUpdate();
						ps.close();
						cn.close();
				}
				catch(Exception e)
				{
						System.out.println("in exception");
						System.out.println(e.getMessage());
						e.printStackTrace();
				}

		}
		public void requestStop()
		{
	    	stop = true;
	  	}

}

/*class MyThread1 extends Thread
{
	public MyThread1()
	{

	}
	public void run()
	{
		int i=0;
		System.out.println("in thread");
		try
		{
			for(i=0;i<5;i++)
			{
				sleep(100);
				System.out.println("i="+i);
			}
		}
		catch(Exception e)
		{
			System.out.println("in exception");
			System.out.println(e.getMessage());
			e.printStackTrace();
		}
	}

}*/
public class updateExamSession
{
		 static MyThread thread1;
		 //static MyThread1 thread2;
		 public updateExamSession(int center,String paper_code)
		 {
				System.out.println("In constructor");
		  		thread1 = new MyThread(center,paper_code);

				thread1.start();
				//thread2 = new MyThread1();

				//thread2.start();

		 }
		 public static void threadStop()
		 {
				thread1.requestStop();
		 }

}

