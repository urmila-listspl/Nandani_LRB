<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"
"http://www.w3.org/TR/html4/loose.dtd">

<%@page import="java.sql.*"%>
<%@page import="java.io.*"%>
<%@page contentType="text/html" pageEncoding="UTF-8"%>
<%@page import="java.util.*"%>
<%@page import="commonClasses.*"%>
<%@page import="commonClasses.dbEnginePack.*"%>
<link rel="stylesheet" href="../csslib/common.css">
<link rel="stylesheet" type="text/css"  href="../csslib/jquery-ui.css">
<script src="../jslib/dhtmlxSuite_v412_pro/codebase/dhtmlx.js"></script>
<script type="text/javascript" src="../jslib/jquery-1.9.1.js"></script>
<script type="text/javascript" src="../jslib/jquery.min.js"></script>
<script type="text/javascript" src="../jslib/jquery-ui.min.js"></script>
<script src="../jslib/commonLibrary.js"></script>
<script src="../jslib/commonAuth.js"></script>
<script src="../jslib/keyListener.js"></script>
<script src="../jslib/login.js"></script>

<%
	response.getCharacterEncoding();
	request.getCharacterEncoding();
	// To detete cookies
	//-----------
	File temp = File.createTempFile("temp", ".txt");
    temp.deleteOnExit();
    FileWriter fileoutput = new FileWriter(temp);
    BufferedWriter buffout = new BufferedWriter(fileoutput);   
    buffout.close();
    fileoutput.close();
    temp.delete();
	//----------
	request.setCharacterEncoding("UTF-8");
	java.util.Date today = new java.util.Date();
    // Get all time zone ids
	String allIDs = new String();    
    String[] zoneIds = TimeZone.getAvailableIDs();

    // View every time zone
    for (int i=0; i<zoneIds.length; i++) 
	{
        // Get time zone by time zone id
        TimeZone tz = TimeZone.getTimeZone(zoneIds[i]);
		
        // Get the display name
        String shortName = tz.getDisplayName(tz.inDaylightTime(today), TimeZone.SHORT);
        String longName = tz.getDisplayName(tz.inDaylightTime(today), TimeZone.LONG);
		allIDs = allIDs +"~"+zoneIds[i];
		//System.out.println(" Zone IDs -> "+zoneIds[i]+" shortName -> "+shortName+" longName -> "+longName);
        // Get the number of hours from GMT
        int rawOffset = tz.getRawOffset();
        int hour = rawOffset / (60*60*1000);
        int min = Math.abs(rawOffset / (60*1000)) % 60;
        // Does the time zone have a daylight savings time period?
        boolean hasDST = tz.useDaylightTime();
    
        // Is the time zone currently in a daylight savings time?
        boolean inDST = tz.inDaylightTime(today);
    }
	
	String baseUrl=request.getServletPath();//getRequestURI();
	int p = baseUrl.lastIndexOf('/');
	baseUrl = baseUrl.substring(0,p);
	p = baseUrl.lastIndexOf('/');
	baseUrl = baseUrl.substring(0,p);
	p = baseUrl.lastIndexOf('/');
	baseUrl = baseUrl.substring(p+1);
    baseUrl=application.getRealPath("/")+baseUrl+"//config//";

	try{
	String textFile=commonClasses.createFormTextFile.writeFormTextFile(baseUrl,"login.xml");
}catch(Exception e){}
%>

	<body  class="form_bgcolor" onLoad="doOnProgramLoad()"> 
		<center>
			<form method="post" action="../menu/man_menu.jsp" name="login" id="login" accept-charset="UTF-8" >
			  <table height="127">
					<tr>
						<td height="169" valign="middle" class="for_tabledata_center"><label style="width:400px"><h3>
					      <p align="center">Login</p>
					      <p align="center"><img src="../images/list-report-166X49.png" width="166" height="49"></p>
				        </td>
					</tr>					
			  </table>
		        <table>
                  <tr class="for_tabledata_right">
                    <td style="display:none"><label id="localeName">Language</label>
                        <select name="localeNameStr" id="localeNameStr"  class="largecodechar_property" style="font-family:Verdana, Arial, Helvetica, sans-serif" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">
                          <option value=""></option>
                          <option value="english">ENGLISH</option>
                          <option value="marathi">MARATHI</option>
                        </select>
                    </td>
                    <td>
					  <label id="usrcd">User Code</label>
                      <input name="usm_code" type="text" class="largecodechar_property"  id="usm_code" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" value="">
                    </td>
                    <td><div id="removePwd"><label id="psw">Password</label>
                        	<input name="usm_password" type="password"  class="largecodechar_property" id="usm_password" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" value=""> 				</div>
                    </td>
                  </tr>
                  <tr class="for_tabledata_right">
                    <td></td>
                    <td class="for_tabledata_left"><input name="usm_langlocale" type="hidden" id="usm_langlocale" class="largecodechar_property"></td>
                    <td></td>
                    <td class="for_tabledata_left"><input name="usm_lasttimezone" type="hidden" id="usm_lasttimezone" class="largecodechar_property"></td>
                  </tr>
                  <tr>
                    <td colspan="3"><input type="text" name="dt" id="dt" style="background-color:#E3EFFF;border-style:none;width:450px;text-align:center;" disabled>
                    </td>
                  </tr>
                  <tr>
                    <td><input name="forqueryresult" type="hidden" id="forqueryresult">
                        <input name="usm_initials" type="hidden" id="usm_initials">
                        <input name="usm_date" type="hidden" id="usm_date">
						<input name="usm_usrtype" type="hidden" id="usm_usrtype">
						<input name="usm_defmodule" type="hidden" id="usm_defmodule">
						<input name="usm_dflttimezone" type="hidden" id="usm_dflttimezone">
					    <input name="dummy_password" type="hidden" id="dummy_password">
					    <input name="user_trace_code" type="hidden" id="user_trace_code">
					</td>
                  </tr>
                  <tr align="center">
                    <td colspan="3"><input name="login_but" type="button" value="Login" id="login_but" class="for_smallbutton" onClick="callJsp()" onFocus="doOnFieldFocus(this)">
                        <label>&nbsp;</label>
                        <input name="exit" type="button" value="Reset" id="exit" class="for_smallbutton" onClick="resetForm_fun()" onFocus="doOnFieldFocus(this)">
					
                    </td>
                  </tr>
                </table>
				 <table id="hidden_tab" name="hidden_tab" ></table>
				</table>
			</form>
		</center>
	</body>
</html>