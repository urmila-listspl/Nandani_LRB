 import java.sql.*;
 import java.io.*;
 import java.util.*;
 import java.lang.Integer;
 import net.sf.jasperreports.engine.*;
 /*import net.sf.jasperreports.engine.export.*;
 import net.sf.jasperreports.j2ee.servlets.*;
 import net.sf.jasperreports.engine.util.*;
 import net.sf.jasperreports.engine.JRException.*;
 import net.sf.jasperreports.view.JasperViewer ;
 import org.apache.commons.digester.* ;
 import org.apache.commons.collections.* ;
 import org.apache.commons.* ;
 import java.text.SimpleDateFormat;
 import net.sf.jasperreports.engine.design.JRDesignStyle;
 import net.sf.jasperreports.engine.JasperReport.*;*/
class callReport
{
	public static void main(String sts[])
	{

	  Connection connection = null;
	  try
	  {
		Class.forName("oracle.jdbc.driver.OracleDriver");
		String oracleURL = "jdbc:oracle:thin:@172.100.30.6:1521:uni";
		connection = DriverManager.getConnection(oracleURL,"hocust","supreme");

		String input_file="D:\\avinash\\share_report.jrxml";

				//System.out.println("input_file------>"+input_file);
			java.util.Map par= new java.util.HashMap();
			JasperReport jr=JasperCompileManager.compileReport(input_file);
				//System.out.println("CompileReport------->"+jr);
			JasperPrint jp = JasperFillManager.fillReport(jr,par,cn);
				//System.out.println("cn------->"+cn);

				JRPdfExporter e1= new  JRPdfExporter();
								e1.setParameter(JRExporterParameter.JASPER_PRINT, jp);
								e1.setParameter(JRExporterParameter.OUTPUT_FILE,(new File(input_file)));
				e1.exportReport();


	  }
catch(Exception e){}

	}
}
