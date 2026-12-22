<%@ page contentType="text/html; charset=UTF-8" pageEncoding="iso-8859-1" language="java" import="java.sql.*" errorPage="" %>
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1" />
<title>Untitled Document</title>
</head>
<body>
		<table class="form_headerandfooter_bgclr">
			<tr>
			  <td class="for_tabledata_right"><div align="left">
			    <input type="button" name="Delete_Row" id="Delete_Row" value="Delete Row"  class="for_largebutton" accesskey="D" onClick="deleteRow_fun()" style="display:none" >
				<input type="button" name="Delete_Entry" id="Delete_Entry" value="Delete Entry"  class="for_largebutton" accesskey="E" onClick="deleteEntry()" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" style="display:none">
				<label id="sarshow" style="display:none">Save And Resume done</label>
		      </div>
			  </td>
			  <td class="for_tabledata_right">
			  
			  <input type="button" name="Search" id="Search"  value="Search"  class="for_smallbutton" accesskey="S" onClick="search_fun()" style="visibility:hidden" onFocus="doOnFieldFocus(this)"  onBlur="doOnFieldBlur(this)">					
					<input type="button" name="First" id="First" value="&lt;&lt;"  class="for_smallbutton" accesskey="F" onClick="firstRow_fun()" onFocus="doOnFieldFocus(this)"  onBlur="doOnFieldBlur(this)" style="display:none">
					<input type="button" name="Previous" id="Previous" value="&lt;"  class="for_smallbutton" accesskey="P" onClick="previousRow_fun()" onFocus="doOnFieldFocus(this)"  onBlur="doOnFieldBlur(this)" style="display:none">
					<input type="button" name="Next"  id="Next" value="&gt;"  class="for_smallbutton" accesskey="N" onClick="nextRow_fun()" onFocus="doOnFieldFocus(this)"  onBlur="doOnFieldBlur(this)" style="display:none">
					<input type="button" name="Last"  id="Last" value="&gt;&gt;"  class="for_smallbutton" accesskey="L" onClick="lastRow_fun()" onFocus="doOnFieldFocus(this)"  onBlur="doOnFieldBlur(this)" style="display:none">
					<input type="button" name="SaveResume" id="SaveResume"  value="Save And Resume"  class="for_verylargebutton" style="display:none"  accesskey="S" onClick="saveAndResume()" onFocus="doOnFieldFocus(this)"  onBlur="doOnFieldBlur(this)">
					<input type="button" name="Save" id="Save"  value="Save"  class="for_smallbutton" accesskey="S" onClick="save_fun()" onFocus="doOnFieldFocus(this)"  onBlur="doOnFieldBlur(this)">
						<input type="button" name="Run_Report_Pdf" id="Run_Report_Pdf" value="Report In PDF" class="for_largebutton" accesskey="R" onClick="createPdforExcle('P')" onFocus="doOnFieldFocus(this)"  onBlur="doOnFieldBlur(this)" style="display:none">	
			   		<input type="button" name="Run_Report_Excel" id="Run_Report_Excel" value="Report In Excel" class="for_largebutton" accesskey="R" onClick="createPdforExcle('E')" onFocus="doOnFieldFocus(this)"  onBlur="doOnFieldBlur(this)" style="display:none">
					<input type="button" name="Changepwd"  id="Changepwd" value="Change Password" class="for_largebutton" style="display:none"  onClick="Mychange()" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" >	
					<input type="button"  name="Reset"  id="Reset" value="Reset" class="for_smallbutton" accesskey="R" onClick="resetForm_fun()" onFocus="doOnFieldFocus(this)"  onBlur="doOnFieldBlur(this)" >
					<input type="button" name="Return"  id="Return" value="Return" class="for_smallbutton" accesskey="U" onClick="returnToMenu()" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" >
					<input type="button" name="Close"  id="Close" value="Close" class="for_smallbutton" accesskey="U" onClick="window.close()" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" style="display:none">	
<input type="button" name="GoToLogin"  id="GoToLogin" value="Log Out" class="for_smallbutton" accesskey="U" onClick="goToLogin_fun()" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" style="display:none">	
					<input type="button" name="Return_Val"  id="Return_Val" value="Return" class="for_smallbutton" accesskey="U" onClick="returnValToFrom_fun()" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" style="display:none">			
					
			 	</td>
			</tr>
		</table>
		</body>
		</html>
